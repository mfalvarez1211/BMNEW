from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta
import jwt
import bcrypt

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# JWT Configuration
SECRET_KEY = os.environ.get('JWT_SECRET', 'blockmoon_secret_key_2024')
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_HOURS = 24

# Create the main app
app = FastAPI(title="Block Moon Studio API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

security = HTTPBearer()

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# ============ MODELS ============

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    name: str
    role: str = "viewer"  # viewer, writer, producer

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    email: str
    name: str
    role: str
    created_at: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

class Film(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    synopsis: str
    genre: List[str]
    year: int
    duration: str
    director: str
    cast: List[str]
    poster_url: str
    backdrop_url: str
    video_url: str = ""
    rating: float = 0.0
    category: List[str] = []
    featured: bool = False
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class Trailer(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    film_id: Optional[str] = None
    logline: str
    duration: str
    thumbnail_url: str
    video_url: str
    category: str
    featured: bool = False
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class Screenplay(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    logline: str
    synopsis: str
    genre: str
    format: str  # Feature, Pilot, Short
    page_count: int
    budget_range: str  # Low, Mid, High
    status: str  # Available, Optioned, In Talks
    tone_comparison: str = ""
    writer_id: str = ""
    writer_name: str = ""
    pdf_url: str = ""
    treatment_url: str = ""
    pitch_deck_url: str = ""
    proof_of_concept_url: str = ""
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class WatchlistItem(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    film_id: str
    added_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class ProducerRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    user_name: str
    user_email: str
    company: str = ""
    message: str = ""
    status: str = "pending"
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class InquiryCreate(BaseModel):
    screenplay_id: str
    message: str

class Inquiry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    screenplay_id: str
    user_id: str
    user_name: str
    user_email: str
    message: str
    status: str = "pending"
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class ScreenplaySubmission(BaseModel):
    title: str
    logline: str
    synopsis: str
    genre: str
    format: str
    page_count: int
    budget_range: str
    tone_comparison: str = ""

# ============ AUTH HELPERS ============

def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

def verify_password(password: str, hashed: str) -> bool:
    return bcrypt.checkpw(password.encode('utf-8'), hashed.encode('utf-8'))

def create_access_token(user_id: str, email: str, role: str) -> str:
    expire = datetime.now(timezone.utc) + timedelta(hours=ACCESS_TOKEN_EXPIRE_HOURS)
    payload = {"sub": user_id, "email": email, "role": role, "exp": expire}
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        user_id = payload.get("sub")
        if user_id is None:
            raise HTTPException(status_code=401, detail="Invalid token")
        user = await db.users.find_one({"id": user_id}, {"_id": 0, "password": 0})
        if user is None:
            raise HTTPException(status_code=401, detail="User not found")
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")

async def get_optional_user(credentials: Optional[HTTPAuthorizationCredentials] = Depends(HTTPBearer(auto_error=False))):
    if credentials is None:
        return None
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        user_id = payload.get("sub")
        user = await db.users.find_one({"id": user_id}, {"_id": 0, "password": 0})
        return user
    except:
        return None

# ============ AUTH ROUTES ============

@api_router.post("/auth/register", response_model=TokenResponse)
async def register(user_data: UserCreate):
    existing = await db.users.find_one({"email": user_data.email})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    user_id = str(uuid.uuid4())
    hashed_pw = hash_password(user_data.password)
    user_doc = {
        "id": user_id,
        "email": user_data.email,
        "password": hashed_pw,
        "name": user_data.name,
        "role": user_data.role,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.users.insert_one(user_doc)
    
    token = create_access_token(user_id, user_data.email, user_data.role)
    user_response = UserResponse(id=user_id, email=user_data.email, name=user_data.name, role=user_data.role, created_at=user_doc["created_at"])
    return TokenResponse(access_token=token, user=user_response)

@api_router.post("/auth/login", response_model=TokenResponse)
async def login(credentials: UserLogin):
    user = await db.users.find_one({"email": credentials.email})
    if not user or not verify_password(credentials.password, user["password"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    token = create_access_token(user["id"], user["email"], user["role"])
    user_response = UserResponse(id=user["id"], email=user["email"], name=user["name"], role=user["role"], created_at=user["created_at"])
    return TokenResponse(access_token=token, user=user_response)

@api_router.get("/auth/me", response_model=UserResponse)
async def get_me(current_user: dict = Depends(get_current_user)):
    return UserResponse(**current_user)

# ============ FILMS ROUTES ============

@api_router.get("/films", response_model=List[Film])
async def get_films(category: Optional[str] = None, genre: Optional[str] = None, featured: Optional[bool] = None):
    query = {}
    if category:
        query["category"] = category
    if genre:
        query["genre"] = genre
    if featured is not None:
        query["featured"] = featured
    films = await db.films.find(query, {"_id": 0}).to_list(100)
    return films

@api_router.get("/films/featured", response_model=Film)
async def get_featured_film():
    film = await db.films.find_one({"featured": True}, {"_id": 0})
    if not film:
        film = await db.films.find_one({}, {"_id": 0})
    if not film:
        raise HTTPException(status_code=404, detail="No films found")
    return film

@api_router.get("/films/categories")
async def get_film_categories():
    films = await db.films.find({}, {"_id": 0, "category": 1}).to_list(1000)
    categories = set()
    for film in films:
        for cat in film.get("category", []):
            categories.add(cat)
    return list(categories)

@api_router.get("/films/{film_id}", response_model=Film)
async def get_film(film_id: str):
    film = await db.films.find_one({"id": film_id}, {"_id": 0})
    if not film:
        raise HTTPException(status_code=404, detail="Film not found")
    return film

@api_router.get("/films/{film_id}/similar", response_model=List[Film])
async def get_similar_films(film_id: str):
    film = await db.films.find_one({"id": film_id}, {"_id": 0})
    if not film:
        raise HTTPException(status_code=404, detail="Film not found")
    similar = await db.films.find({"genre": {"$in": film.get("genre", [])}, "id": {"$ne": film_id}}, {"_id": 0}).to_list(6)
    return similar

# ============ TRAILERS ROUTES ============

@api_router.get("/trailers", response_model=List[Trailer])
async def get_trailers(category: Optional[str] = None, featured: Optional[bool] = None):
    query = {}
    if category:
        query["category"] = category
    if featured is not None:
        query["featured"] = featured
    trailers = await db.trailers.find(query, {"_id": 0}).to_list(100)
    return trailers

@api_router.get("/trailers/featured", response_model=Trailer)
async def get_featured_trailer():
    trailer = await db.trailers.find_one({"featured": True}, {"_id": 0})
    if not trailer:
        trailer = await db.trailers.find_one({}, {"_id": 0})
    if not trailer:
        raise HTTPException(status_code=404, detail="No trailers found")
    return trailer

@api_router.get("/trailers/categories")
async def get_trailer_categories():
    trailers = await db.trailers.find({}, {"_id": 0, "category": 1}).to_list(1000)
    categories = set(t.get("category") for t in trailers if t.get("category"))
    return list(categories)

@api_router.get("/trailers/{trailer_id}", response_model=Trailer)
async def get_trailer(trailer_id: str):
    trailer = await db.trailers.find_one({"id": trailer_id}, {"_id": 0})
    if not trailer:
        raise HTTPException(status_code=404, detail="Trailer not found")
    return trailer

# ============ SCREENPLAYS ROUTES ============

@api_router.get("/screenplays", response_model=List[Screenplay])
async def get_screenplays(
    genre: Optional[str] = None,
    format: Optional[str] = None,
    budget_range: Optional[str] = None,
    status: Optional[str] = None,
    current_user: dict = Depends(get_optional_user)
):
    query = {}
    if genre:
        query["genre"] = genre
    if format:
        query["format"] = format
    if budget_range:
        query["budget_range"] = budget_range
    if status:
        query["status"] = status
    
    screenplays = await db.screenplays.find(query, {"_id": 0}).to_list(100)
    
    # If user is not a verified producer, hide sensitive info
    if not current_user or current_user.get("role") != "producer":
        for sp in screenplays:
            sp["pdf_url"] = ""
            sp["treatment_url"] = ""
            sp["pitch_deck_url"] = ""
    
    return screenplays

@api_router.get("/screenplays/{screenplay_id}", response_model=Screenplay)
async def get_screenplay(screenplay_id: str, current_user: dict = Depends(get_optional_user)):
    screenplay = await db.screenplays.find_one({"id": screenplay_id}, {"_id": 0})
    if not screenplay:
        raise HTTPException(status_code=404, detail="Screenplay not found")
    
    # If user is not a verified producer, hide download URLs
    if not current_user or current_user.get("role") != "producer":
        screenplay["pdf_url"] = ""
        screenplay["treatment_url"] = ""
        screenplay["pitch_deck_url"] = ""
    
    return screenplay

@api_router.post("/screenplays/submit", response_model=Screenplay)
async def submit_screenplay(submission: ScreenplaySubmission, current_user: dict = Depends(get_current_user)):
    screenplay_id = str(uuid.uuid4())
    screenplay_doc = {
        "id": screenplay_id,
        "title": submission.title,
        "logline": submission.logline,
        "synopsis": submission.synopsis,
        "genre": submission.genre,
        "format": submission.format,
        "page_count": submission.page_count,
        "budget_range": submission.budget_range,
        "status": "Available",
        "tone_comparison": submission.tone_comparison,
        "writer_id": current_user["id"],
        "writer_name": current_user["name"],
        "pdf_url": "",
        "treatment_url": "",
        "pitch_deck_url": "",
        "proof_of_concept_url": "",
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.screenplays.insert_one(screenplay_doc)
    return Screenplay(**screenplay_doc)

@api_router.post("/screenplays/{screenplay_id}/inquiry")
async def create_inquiry(screenplay_id: str, inquiry_data: InquiryCreate, current_user: dict = Depends(get_current_user)):
    screenplay = await db.screenplays.find_one({"id": screenplay_id}, {"_id": 0})
    if not screenplay:
        raise HTTPException(status_code=404, detail="Screenplay not found")
    
    inquiry_doc = {
        "id": str(uuid.uuid4()),
        "screenplay_id": screenplay_id,
        "user_id": current_user["id"],
        "user_name": current_user["name"],
        "user_email": current_user["email"],
        "message": inquiry_data.message,
        "status": "pending",
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.inquiries.insert_one(inquiry_doc)
    return {"message": "Inquiry submitted successfully", "inquiry_id": inquiry_doc["id"]}

# ============ WATCHLIST ROUTES ============

@api_router.get("/watchlist", response_model=List[Film])
async def get_watchlist(current_user: dict = Depends(get_current_user)):
    watchlist = await db.watchlist.find({"user_id": current_user["id"]}, {"_id": 0}).to_list(100)
    film_ids = [w["film_id"] for w in watchlist]
    films = await db.films.find({"id": {"$in": film_ids}}, {"_id": 0}).to_list(100)
    return films

@api_router.post("/watchlist/{film_id}")
async def add_to_watchlist(film_id: str, current_user: dict = Depends(get_current_user)):
    existing = await db.watchlist.find_one({"user_id": current_user["id"], "film_id": film_id})
    if existing:
        return {"message": "Already in watchlist"}
    
    watchlist_item = {
        "id": str(uuid.uuid4()),
        "user_id": current_user["id"],
        "film_id": film_id,
        "added_at": datetime.now(timezone.utc).isoformat()
    }
    await db.watchlist.insert_one(watchlist_item)
    return {"message": "Added to watchlist"}

@api_router.delete("/watchlist/{film_id}")
async def remove_from_watchlist(film_id: str, current_user: dict = Depends(get_current_user)):
    result = await db.watchlist.delete_one({"user_id": current_user["id"], "film_id": film_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Item not in watchlist")
    return {"message": "Removed from watchlist"}

# ============ PRODUCER ACCESS ROUTES ============

@api_router.post("/producer-access/request")
async def request_producer_access(company: str = "", message: str = "", current_user: dict = Depends(get_current_user)):
    existing = await db.producer_requests.find_one({"user_id": current_user["id"], "status": "pending"})
    if existing:
        return {"message": "You already have a pending request"}
    
    request_doc = {
        "id": str(uuid.uuid4()),
        "user_id": current_user["id"],
        "user_name": current_user["name"],
        "user_email": current_user["email"],
        "company": company,
        "message": message,
        "status": "pending",
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.producer_requests.insert_one(request_doc)
    return {"message": "Producer access request submitted"}

# ============ SEARCH ROUTES ============

@api_router.get("/search")
async def search(q: str, type: Optional[str] = None):
    results = {"films": [], "trailers": [], "screenplays": []}
    
    if not type or type == "films":
        films = await db.films.find(
            {"$or": [{"title": {"$regex": q, "$options": "i"}}, {"synopsis": {"$regex": q, "$options": "i"}}]},
            {"_id": 0}
        ).to_list(20)
        results["films"] = films
    
    if not type or type == "trailers":
        trailers = await db.trailers.find(
            {"$or": [{"title": {"$regex": q, "$options": "i"}}, {"logline": {"$regex": q, "$options": "i"}}]},
            {"_id": 0}
        ).to_list(20)
        results["trailers"] = trailers
    
    if not type or type == "screenplays":
        screenplays = await db.screenplays.find(
            {"$or": [{"title": {"$regex": q, "$options": "i"}}, {"logline": {"$regex": q, "$options": "i"}}]},
            {"_id": 0}
        ).to_list(20)
        results["screenplays"] = screenplays
    
    return results

# ============ SEED DATA ============

@api_router.post("/seed")
async def seed_database():
    # Check if already seeded
    film_count = await db.films.count_documents({})
    if film_count > 0:
        return {"message": "Database already seeded"}
    
    # Seed Films
    films_data = [
        {
            "id": str(uuid.uuid4()),
            "title": "Echoes of the Void",
            "synopsis": "A lone astronaut discovers an ancient signal from the edge of the universe, leading humanity to question its place among the stars. As she ventures deeper into space, she uncovers a truth that will change everything.",
            "genre": ["Sci-Fi", "Drama", "Mystery"],
            "year": 2024,
            "duration": "2h 18m",
            "director": "Sarah Chen",
            "cast": ["Emma Stone", "Oscar Isaac", "Cate Blanchett"],
            "poster_url": "https://images.pexels.com/photos/3137890/pexels-photo-3137890.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
            "backdrop_url": "https://images.unsplash.com/photo-1707391566232-e92263a08b6c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MTN8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBmaWxtJTIwc3RpbGwlMjBzY2ktZmklMjBkcmFtYXxlbnwwfHx8fDE3NzE4MzUwODl8MA&ixlib=rb-4.1.0&q=85",
            "video_url": "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_10mb.mp4",
            "rating": 8.7,
            "category": ["Featured", "Trending Now", "Award Winners", "Sci-Fi"],
            "featured": True,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "The Last Garden",
            "synopsis": "In a world ravaged by climate collapse, a young botanist discovers the last garden on Earth and must protect it from those who would exploit it.",
            "genre": ["Drama", "Thriller"],
            "year": 2024,
            "duration": "1h 54m",
            "director": "Marcus Webb",
            "cast": ["Saoirse Ronan", "Dev Patel"],
            "poster_url": "https://images.pexels.com/photos/7900589/pexels-photo-7900589.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
            "backdrop_url": "https://images.unsplash.com/photo-1697564264886-3208e56eb4bf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MTN8MHwxfHNlYXJjaHwzfHxjaW5lbWF0aWMlMjBmaWxtJTIwc3RpbGwlMjBzY2ktZmklMjBkcmFtYXxlbnwwfHx8fDE3NzE4MzUwODl8MA&ixlib=rb-4.1.0&q=85",
            "video_url": "",
            "rating": 8.2,
            "category": ["New on Block Moon", "Drama", "Trending Now"],
            "featured": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Midnight Protocol",
            "synopsis": "A retired spy is pulled back into the shadows when a ghost from her past resurfaces with information that could start World War III.",
            "genre": ["Action", "Thriller", "Drama"],
            "year": 2023,
            "duration": "2h 05m",
            "director": "James Liu",
            "cast": ["Charlize Theron", "Idris Elba", "John Boyega"],
            "poster_url": "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500",
            "backdrop_url": "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920",
            "video_url": "",
            "rating": 7.9,
            "category": ["Action", "Thriller", "Trending Now"],
            "featured": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Whispers in Seoul",
            "synopsis": "Two strangers meet during a power outage in Seoul and share one night that will change their lives forever.",
            "genre": ["Romance", "Drama"],
            "year": 2024,
            "duration": "1h 48m",
            "director": "Park Min-young",
            "cast": ["Son Ye-jin", "Park Seo-joon"],
            "poster_url": "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500",
            "backdrop_url": "https://images.unsplash.com/photo-1524293568345-75d62c3664f7?w=1920",
            "video_url": "",
            "rating": 8.4,
            "category": ["International Cinema", "Drama", "New on Block Moon"],
            "featured": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "The Comedian's Last Stand",
            "synopsis": "An aging comedian faces his mortality while preparing for one final show that could redeem his controversial legacy.",
            "genre": ["Comedy", "Drama"],
            "year": 2023,
            "duration": "1h 42m",
            "director": "Judd Apatow",
            "cast": ["Bill Murray", "Aubrey Plaza", "Pete Davidson"],
            "poster_url": "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=500",
            "backdrop_url": "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=1920",
            "video_url": "",
            "rating": 7.6,
            "category": ["Comedy", "Independent Picks", "Award Winners"],
            "featured": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Neon Requiem",
            "synopsis": "In a cyberpunk Tokyo, a street artist discovers her murals can predict the future, making her a target for powerful corporations.",
            "genre": ["Sci-Fi", "Thriller", "Action"],
            "year": 2024,
            "duration": "2h 12m",
            "director": "Takashi Miike",
            "cast": ["Karen Fukuhara", "Hiroyuki Sanada"],
            "poster_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500",
            "backdrop_url": "https://images.unsplash.com/photo-1545486332-9e0999c535b2?w=1920",
            "video_url": "",
            "rating": 8.1,
            "category": ["Sci-Fi", "International Cinema", "Trending Now"],
            "featured": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "The Weight of Water",
            "synopsis": "A documentary filmmaker follows a group of climate refugees as they make a dangerous journey across a flooded continent.",
            "genre": ["Drama", "Documentary"],
            "year": 2024,
            "duration": "1h 58m",
            "director": "Chloé Zhao",
            "cast": ["Documentary Cast"],
            "poster_url": "https://images.unsplash.com/photo-1551244072-5d12893278ab?w=500",
            "backdrop_url": "https://images.unsplash.com/photo-1468413253725-0d5181091126?w=1920",
            "video_url": "",
            "rating": 9.1,
            "category": ["Award Winners", "Drama", "Festival Selections"],
            "featured": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Blood & Honey",
            "synopsis": "A revenge thriller set in the world of competitive beekeeping, where family secrets are as deadly as the stings.",
            "genre": ["Thriller", "Drama"],
            "year": 2023,
            "duration": "1h 51m",
            "director": "Emerald Fennell",
            "cast": ["Florence Pugh", "Barry Keoghan"],
            "poster_url": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500",
            "backdrop_url": "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1920",
            "video_url": "",
            "rating": 7.8,
            "category": ["Thriller", "Independent Picks", "New on Block Moon"],
            "featured": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Digital Souls",
            "synopsis": "When consciousness can be uploaded, a detective must solve a murder where the victim's backup refuses to testify.",
            "genre": ["Sci-Fi", "Mystery", "Thriller"],
            "year": 2024,
            "duration": "2h 22m",
            "director": "Denis Villeneuve",
            "cast": ["Rebecca Ferguson", "Timothée Chalamet"],
            "poster_url": "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500",
            "backdrop_url": "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1920",
            "video_url": "",
            "rating": 8.9,
            "category": ["Sci-Fi", "Mystery", "Award Winners", "Trending Now"],
            "featured": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "The Baker's Daughter",
            "synopsis": "A heartwarming tale of a young woman who returns to her hometown to save her father's struggling bakery.",
            "genre": ["Comedy", "Drama", "Romance"],
            "year": 2023,
            "duration": "1h 36m",
            "director": "Nancy Meyers",
            "cast": ["Zendaya", "Paul Rudd", "Meryl Streep"],
            "poster_url": "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=500",
            "backdrop_url": "https://images.unsplash.com/photo-1486427944544-d2c6128c5d44?w=1920",
            "video_url": "",
            "rating": 7.4,
            "category": ["Comedy", "Drama", "New on Block Moon"],
            "featured": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        }
    ]
    await db.films.insert_many(films_data)
    
    # Seed Trailers
    trailers_data = [
        {
            "id": str(uuid.uuid4()),
            "title": "Echoes of the Void - Official Trailer",
            "film_id": films_data[0]["id"],
            "logline": "The universe has been waiting. Watch the official trailer for the most anticipated sci-fi film of the year.",
            "duration": "2:34",
            "thumbnail_url": "https://images.pexels.com/photos/3137890/pexels-photo-3137890.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
            "video_url": "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_10mb.mp4",
            "category": "Upcoming Releases",
            "featured": True,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Project Helios - Proof of Concept",
            "film_id": None,
            "logline": "A dying sun. A desperate mission. One chance to save humanity.",
            "duration": "3:45",
            "thumbnail_url": "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=500",
            "video_url": "",
            "category": "Proof of Concept Shorts",
            "featured": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "The Silent City - Teaser",
            "film_id": None,
            "logline": "In a world where sound is currency, silence is rebellion.",
            "duration": "1:30",
            "thumbnail_url": "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500",
            "video_url": "",
            "category": "Acquisition Spotlight",
            "featured": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Midnight Protocol - Official Trailer",
            "film_id": films_data[2]["id"],
            "logline": "She thought she was out. They pulled her back in.",
            "duration": "2:15",
            "thumbnail_url": "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500",
            "video_url": "",
            "category": "Recently Added",
            "featured": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Neon Requiem - Teaser",
            "film_id": films_data[5]["id"],
            "logline": "Her art predicts the future. Now the future wants her dead.",
            "duration": "1:45",
            "thumbnail_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500",
            "video_url": "",
            "category": "Most Watched",
            "featured": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "The Forgotten Shore - Pitch Reel",
            "film_id": None,
            "logline": "A fishing village harbors a secret that has slept for a thousand years.",
            "duration": "4:20",
            "thumbnail_url": "https://images.unsplash.com/photo-1468413253725-0d5181091126?w=500",
            "video_url": "",
            "category": "Staff Picks",
            "featured": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Binary Hearts - Short Film",
            "film_id": None,
            "logline": "In 2089, an AI falls in love with its creator's daughter.",
            "duration": "12:00",
            "thumbnail_url": "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500",
            "video_url": "",
            "category": "Proof of Concept Shorts",
            "featured": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Digital Souls - Sneak Peek",
            "film_id": films_data[8]["id"],
            "logline": "The first look at Denis Villeneuve's mind-bending mystery.",
            "duration": "0:45",
            "thumbnail_url": "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500",
            "video_url": "",
            "category": "Upcoming Releases",
            "featured": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        }
    ]
    await db.trailers.insert_many(trailers_data)
    
    # Seed Screenplays
    screenplays_data = [
        {
            "id": str(uuid.uuid4()),
            "title": "The Glass Menagerie Protocol",
            "logline": "A memory-erasing technology designed to treat trauma becomes a weapon in the hands of a grieving father who will do anything to forget.",
            "synopsis": "Dr. Elena Vasquez has developed revolutionary technology that can selectively erase traumatic memories. When Marcus Chen, a wealthy tech mogul whose daughter was killed in a terrorist attack, learns of her work, he becomes obsessed with erasing every memory of his child to escape his pain. But Elena discovers that Marcus's grief isn't just personal—he's funding a shadow operation to weaponize her technology, planning to erase the memories of witnesses to his illegal arms dealings. As Elena races to stop him, she must confront her own buried memories and the ethical implications of a world where pain can simply be deleted.",
            "genre": "Sci-Fi Thriller",
            "format": "Feature",
            "page_count": 118,
            "budget_range": "Mid",
            "status": "Available",
            "tone_comparison": "In the vein of Eternal Sunshine meets The Bourne Identity",
            "writer_id": "",
            "writer_name": "Alexandra Reeves",
            "pdf_url": "/mock/scripts/glass_menagerie_protocol.pdf",
            "treatment_url": "/mock/treatments/glass_menagerie_treatment.pdf",
            "pitch_deck_url": "/mock/decks/glass_menagerie_deck.pdf",
            "proof_of_concept_url": "",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Daughters of the Dust Road",
            "logline": "Three generations of women from a Louisiana fishing family must confront their secrets when a hurricane forces them to evacuate together.",
            "synopsis": "When Category 5 Hurricane Celestine bears down on their isolated Louisiana bayou community, the Thibodaux women—grandmother Odette, daughter Marie, and granddaughter Jade—must flee together for the first time in years. What begins as a tense road trip north becomes a reckoning with family secrets: Odette's affair with a white man during Jim Crow, Marie's abandoned music career and addiction, and Jade's pregnancy by her married professor. As the storm destroys their physical home, the women must decide whether to rebuild their fractured relationships or let them wash away forever.",
            "genre": "Drama",
            "format": "Feature",
            "page_count": 105,
            "budget_range": "Low",
            "status": "Available",
            "tone_comparison": "In the vein of Moonlight meets Steel Magnolias",
            "writer_id": "",
            "writer_name": "Denise Thibodaux",
            "pdf_url": "/mock/scripts/daughters_dust_road.pdf",
            "treatment_url": "",
            "pitch_deck_url": "",
            "proof_of_concept_url": "",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "The Algorithm",
            "logline": "A social media content moderator discovers she's been training an AI that's manipulating elections worldwide.",
            "synopsis": "Sara works the night shift moderating content for Nexus, the world's largest social platform. When she notices patterns in the posts she's flagging, she realizes she's not just removing harmful content—she's training an AI to identify and suppress specific political narratives. Her investigation leads her to a conspiracy involving Nexus's enigmatic founder, a shadow group of tech billionaires, and an upcoming global election. With her every move tracked by the algorithm she helped create, Sara must find a way to expose the truth before democracy itself becomes obsolete.",
            "genre": "Thriller",
            "format": "Pilot",
            "page_count": 62,
            "budget_range": "High",
            "status": "In Talks",
            "tone_comparison": "In the vein of The Social Network meets Mr. Robot",
            "writer_id": "",
            "writer_name": "Michael Torres",
            "pdf_url": "/mock/scripts/the_algorithm.pdf",
            "treatment_url": "/mock/treatments/the_algorithm_treatment.pdf",
            "pitch_deck_url": "/mock/decks/the_algorithm_deck.pdf",
            "proof_of_concept_url": "",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Bone Garden",
            "logline": "A forensic botanist at a body farm falls in love with a grieving widow whose husband's remains hold the key to a cold case.",
            "synopsis": "Dr. Ruth Okonkwo studies how plants interact with human decomposition at a Tennessee body farm. When Helen Marsh donates her recently deceased husband's body for research, Ruth discovers anomalies suggesting he didn't die of natural causes. As Ruth investigates, she and Helen form an unexpected bond that complicates everything. Ruth must choose between her growing feelings for Helen and the truth: Helen may have killed her husband, and Ruth may be helping her get away with it.",
            "genre": "Mystery Romance",
            "format": "Feature",
            "page_count": 112,
            "budget_range": "Mid",
            "status": "Available",
            "tone_comparison": "In the vein of Carol meets Knives Out",
            "writer_id": "",
            "writer_name": "Sarah Chen-Williams",
            "pdf_url": "/mock/scripts/bone_garden.pdf",
            "treatment_url": "",
            "pitch_deck_url": "/mock/decks/bone_garden_deck.pdf",
            "proof_of_concept_url": "",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "The Last Lighthouse Keeper",
            "logline": "When automation threatens to end a centuries-old tradition, a young lighthouse keeper must prove that some jobs still need a human soul.",
            "synopsis": "On a remote Scottish island, 28-year-old Finn MacLeod is the last in a long line of lighthouse keepers. When the maritime authority announces the lighthouse will be fully automated, Finn has three months to prove his position is still necessary. As he documents his work for the review board, Finn begins receiving mysterious distress signals that the automated systems can't detect. With the help of a skeptical inspector sent to evaluate him, Finn uncovers a smuggling operation using the lighthouse's blind spots—the same blind spots only a human keeper would notice.",
            "genre": "Drama Thriller",
            "format": "Feature",
            "page_count": 98,
            "budget_range": "Low",
            "status": "Optioned",
            "tone_comparison": "In the vein of The Lighthouse meets A24 slow-burn",
            "writer_id": "",
            "writer_name": "Iain MacPherson",
            "pdf_url": "/mock/scripts/last_lighthouse.pdf",
            "treatment_url": "/mock/treatments/last_lighthouse_treatment.pdf",
            "pitch_deck_url": "",
            "proof_of_concept_url": "/mock/trailers/lighthouse_poc.mp4",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Neon Samurai",
            "logline": "In Neo-Tokyo 2099, a disgraced ronin with a quantum blade must protect the last analog human from corporate assassins.",
            "synopsis": "In a world where everyone is digitally connected, Kenji Tanaka is a bouncer at an underground club—and the last person in Neo-Tokyo without neural implants. When corporate assassins come for him, he's saved by Yuki, a ronin wielding a blade that can cut through any digital defense. Yuki reveals that Kenji's analog brain makes him the key to a resistance movement fighting corporate control. As they flee through the neon-lit underworld, Kenji must decide if he's ready to become the symbol of a revolution he never asked to join.",
            "genre": "Sci-Fi Action",
            "format": "Feature",
            "page_count": 124,
            "budget_range": "High",
            "status": "Available",
            "tone_comparison": "In the vein of Blade Runner meets Kill Bill",
            "writer_id": "",
            "writer_name": "Takeshi Yamamoto",
            "pdf_url": "/mock/scripts/neon_samurai.pdf",
            "treatment_url": "/mock/treatments/neon_samurai_treatment.pdf",
            "pitch_deck_url": "/mock/decks/neon_samurai_deck.pdf",
            "proof_of_concept_url": "/mock/trailers/neon_samurai_poc.mp4",
            "created_at": datetime.now(timezone.utc).isoformat()
        }
    ]
    await db.screenplays.insert_many(screenplays_data)
    
    return {"message": "Database seeded successfully", "films": len(films_data), "trailers": len(trailers_data), "screenplays": len(screenplays_data)}

# ============ ROOT ============

@api_router.get("/")
async def root():
    return {"message": "Block Moon Studio API", "version": "1.0.0"}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
