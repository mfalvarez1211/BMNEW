/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: ["./src/**/*.{js,jsx,ts,tsx}"],
    theme: {
    	extend: {
    		colors: {
    			background: {
    				DEFAULT: '#020204',
    				paper: '#0A0A0C',
    				surface: '#121214'
    			},
    			text: {
    				primary: '#F8FAFC',
    				secondary: '#94A3B8',
    				muted: '#475569'
    			},
    			accent: {
    				primary: '#E2E8F0',
    				glow: 'rgba(226, 232, 240, 0.5)',
    				highlight: '#3B82F6',
    				error: '#EF4444',
    				success: '#10B981'
    			},
    			border: 'hsl(var(--border))',
    			input: 'hsl(var(--input))',
    			ring: 'hsl(var(--ring))',
    			foreground: 'hsl(var(--foreground))',
    			primary: {
    				DEFAULT: 'hsl(var(--primary))',
    				foreground: 'hsl(var(--primary-foreground))'
    			},
    			secondary: {
    				DEFAULT: 'hsl(var(--secondary))',
    				foreground: 'hsl(var(--secondary-foreground))'
    			},
    			destructive: {
    				DEFAULT: 'hsl(var(--destructive))',
    				foreground: 'hsl(var(--destructive-foreground))'
    			},
    			muted: {
    				DEFAULT: 'hsl(var(--muted))',
    				foreground: 'hsl(var(--muted-foreground))'
    			},
    			popover: {
    				DEFAULT: 'hsl(var(--popover))',
    				foreground: 'hsl(var(--popover-foreground))'
    			},
    			card: {
    				DEFAULT: 'hsl(var(--card))',
    				foreground: 'hsl(var(--card-foreground))'
    			},
    			chart: {
    				'1': 'hsl(var(--chart-1))',
    				'2': 'hsl(var(--chart-2))',
    				'3': 'hsl(var(--chart-3))',
    				'4': 'hsl(var(--chart-4))',
    				'5': 'hsl(var(--chart-5))'
    			}
    		},
    		fontFamily: {
    			heading: ['Playfair Display', 'serif'],
    			body: ['DM Sans', 'sans-serif'],
    			mono: ['JetBrains Mono', 'monospace']
    		},
    		borderRadius: {
    			lg: 'var(--radius)',
    			md: 'calc(var(--radius) - 2px)',
    			sm: 'calc(var(--radius) - 4px)'
    		},
    		animation: {
    			'fade-in': 'fadeIn 0.5s ease-out',
    			'slide-up': 'slideUp 0.5s ease-out',
    			'slide-down': 'slideDown 0.3s ease-out',
    			'scale-in': 'scaleIn 0.3s ease-out',
    			'glow-pulse': 'glowPulse 2s ease-in-out infinite'
    		},
    		keyframes: {
    			fadeIn: {
    				'0%': { opacity: '0' },
    				'100%': { opacity: '1' }
    			},
    			slideUp: {
    				'0%': { opacity: '0', transform: 'translateY(20px)' },
    				'100%': { opacity: '1', transform: 'translateY(0)' }
    			},
    			slideDown: {
    				'0%': { opacity: '0', transform: 'translateY(-10px)' },
    				'100%': { opacity: '1', transform: 'translateY(0)' }
    			},
    			scaleIn: {
    				'0%': { opacity: '0', transform: 'scale(0.95)' },
    				'100%': { opacity: '1', transform: 'scale(1)' }
    			},
    			glowPulse: {
    				'0%, 100%': { boxShadow: '0 0 20px -5px rgba(226, 232, 240, 0.15)' },
    				'50%': { boxShadow: '0 0 30px -5px rgba(226, 232, 240, 0.3)' }
    			}
    		}
    	}
    },
    plugins: [require("tailwindcss-animate")],
};
