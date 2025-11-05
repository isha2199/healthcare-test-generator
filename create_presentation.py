#!/usr/bin/env python3
"""
Healthcare Test Generator - PowerPoint Presentation Generator
Creates a professional presentation for the project
"""

from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN
from pptx.dml.color import RGBColor

# Create presentation
prs = Presentation()
prs.slide_width = Inches(10)
prs.slide_height = Inches(7.5)

# Define color scheme
DARK_BLUE = RGBColor(25, 55, 109)
LIGHT_BLUE = RGBColor(79, 129, 189)
ACCENT_GREEN = RGBColor(0, 176, 80)
WHITE = RGBColor(255, 255, 255)
DARK_GRAY = RGBColor(64, 64, 64)

def add_title_slide(prs, title, subtitle):
    """Add title slide"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])  # Blank layout
    background = slide.background
    fill = background.fill
    fill.solid()
    fill.fore_color.rgb = DARK_BLUE
    
    # Add title
    title_box = slide.shapes.add_textbox(Inches(0.5), Inches(2.5), Inches(9), Inches(1.5))
    title_frame = title_box.text_frame
    title_frame.word_wrap = True
    p = title_frame.paragraphs[0]
    p.text = title
    p.font.size = Pt(60)
    p.font.bold = True
    p.font.color.rgb = WHITE
    p.alignment = PP_ALIGN.CENTER
    
    # Add subtitle
    subtitle_box = slide.shapes.add_textbox(Inches(0.5), Inches(4.2), Inches(9), Inches(2))
    subtitle_frame = subtitle_box.text_frame
    subtitle_frame.word_wrap = True
    p = subtitle_frame.paragraphs[0]
    p.text = subtitle
    p.font.size = Pt(28)
    p.font.color.rgb = LIGHT_BLUE
    p.alignment = PP_ALIGN.CENTER
    
    return slide

def add_content_slide(prs, title, content_list):
    """Add content slide with bullet points"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])  # Blank layout
    
    # Add title background
    title_shape = slide.shapes.add_shape(1, Inches(0), Inches(0), Inches(10), Inches(1))
    title_shape.fill.solid()
    title_shape.fill.fore_color.rgb = DARK_BLUE
    title_shape.line.color.rgb = DARK_BLUE
    
    # Add title text
    title_box = slide.shapes.add_textbox(Inches(0.5), Inches(0.2), Inches(9), Inches(0.8))
    title_frame = title_box.text_frame
    p = title_frame.paragraphs[0]
    p.text = title
    p.font.size = Pt(44)
    p.font.bold = True
    p.font.color.rgb = WHITE
    
    # Add content
    content_box = slide.shapes.add_textbox(Inches(0.8), Inches(1.5), Inches(8.4), Inches(5.5))
    text_frame = content_box.text_frame
    text_frame.word_wrap = True
    
    for i, item in enumerate(content_list):
        if i == 0:
            p = text_frame.paragraphs[0]
        else:
            p = text_frame.add_paragraph()
        p.text = item
        p.font.size = Pt(20)
        p.font.color.rgb = DARK_GRAY
        p.level = 0
        p.space_before = Pt(6)
        p.space_after = Pt(6)
    
    return slide

def add_two_column_slide(prs, title, left_title, left_items, right_title, right_items):
    """Add two-column slide"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    
    # Add title background
    title_shape = slide.shapes.add_shape(1, Inches(0), Inches(0), Inches(10), Inches(1))
    title_shape.fill.solid()
    title_shape.fill.fore_color.rgb = DARK_BLUE
    title_shape.line.color.rgb = DARK_BLUE
    
    # Add title
    title_box = slide.shapes.add_textbox(Inches(0.5), Inches(0.2), Inches(9), Inches(0.8))
    title_frame = title_box.text_frame
    p = title_frame.paragraphs[0]
    p.text = title
    p.font.size = Pt(44)
    p.font.bold = True
    p.font.color.rgb = WHITE
    
    # Left column
    left_box = slide.shapes.add_textbox(Inches(0.5), Inches(1.3), Inches(4.5), Inches(5.8))
    left_frame = left_box.text_frame
    left_frame.word_wrap = True
    
    # Left title
    p = left_frame.paragraphs[0]
    p.text = left_title
    p.font.size = Pt(24)
    p.font.bold = True
    p.font.color.rgb = LIGHT_BLUE
    p.space_after = Pt(12)
    
    # Left items
    for item in left_items:
        p = left_frame.add_paragraph()
        p.text = "• " + item
        p.font.size = Pt(18)
        p.font.color.rgb = DARK_GRAY
        p.space_after = Pt(8)
    
    # Right column
    right_box = slide.shapes.add_textbox(Inches(5.2), Inches(1.3), Inches(4.3), Inches(5.8))
    right_frame = right_box.text_frame
    right_frame.word_wrap = True
    
    # Right title
    p = right_frame.paragraphs[0]
    p.text = right_title
    p.font.size = Pt(24)
    p.font.bold = True
    p.font.color.rgb = LIGHT_BLUE
    p.space_after = Pt(12)
    
    # Right items
    for item in right_items:
        p = right_frame.add_paragraph()
        p.text = "• " + item
        p.font.size = Pt(18)
        p.font.color.rgb = DARK_GRAY
        p.space_after = Pt(8)
    
    return slide

# Slide 1: Title Slide
add_title_slide(prs, "Healthcare Test Generator", "AI-Powered Test Case Generation for Medical Device Software")

# Slide 2: Problem Statement
add_content_slide(prs, "Problem Statement", [
    "❌ Manual test case creation is time-consuming (weeks per project)",
    "❌ Inconsistent test quality across teams",
    "❌ Compliance gaps and audit failures",
    "❌ Poor traceability between requirements and tests",
    "❌ Difficult ALM tool integration"
])

# Slide 3: Solution
add_content_slide(prs, "Our Solution", [
    "✅ AI-powered automation - Generate test cases in minutes",
    "✅ Compliance-first approach - Built-in healthcare standards",
    "✅ Full traceability - Requirement-to-test mapping",
    "✅ Enterprise-ready - Jira, Polarion, Azure DevOps integration",
    "✅ Cloud-deployed - Shareable links, no installation needed"
])

# Slide 4: Key Features
add_two_column_slide(prs, "Key Features",
    "Core Capabilities",
    [
        "Document Upload & Parsing",
        "Intelligent Test Generation",
        "Compliance Validation",
        "Traceability Matrix",
        "Code Analysis"
    ],
    "Supported Standards",
    [
        "FDA 21 CFR Part 11",
        "IEC 62304",
        "ISO 9001, 13485, 27001",
        "GDPR",
        "HIPAA"
    ]
)

# Slide 5: Technology Stack
add_two_column_slide(prs, "Technology Stack",
    "Backend",
    [
        "Node.js + Express.js",
        "MongoDB with Mongoose",
        "Google Gemini AI",
        "JWT Authentication",
        "Helmet.js Security"
    ],
    "Frontend",
    [
        "React 18",
        "Material-UI Components",
        "Axios HTTP Client",
        "React Hooks",
        "Responsive Design"
    ]
)

# Slide 6: Workflow
add_content_slide(prs, "How It Works", [
    "1️⃣  User uploads requirement document (PDF, DOCX, XML, MD, TXT)",
    "2️⃣  System extracts requirements using AI",
    "3️⃣  Generates comprehensive test cases automatically",
    "4️⃣  Validates compliance against healthcare standards",
    "5️⃣  Creates traceability matrix for audit readiness",
    "6️⃣  Exports or syncs to ALM tools (Jira, Polarion, Azure DevOps)"
])

# Slide 7: Test Case Output
add_content_slide(prs, "Sample Test Case Output", [
    "✓ Test Case ID & Title",
    "✓ Detailed Description",
    "✓ Preconditions (system state, user roles, data setup)",
    "✓ Step-by-step Actions with Expected Results",
    "✓ Postconditions (cleanup, data persistence)",
    "✓ Test Data (inputs, expected outputs)",
    "✓ Compliance Standards Mapping"
])

# Slide 8: Business Benefits
add_two_column_slide(prs, "Business Benefits",
    "Time & Cost Savings",
    [
        "95% faster test creation",
        "40-60 hrs → 2-3 hrs per project",
        "Reduced QA resource needs",
        "Lower compliance audit costs"
    ],
    "Quality & Risk",
    [
        "Consistent test quality",
        "Better coverage",
        "Fewer compliance gaps",
        "Full audit traceability"
    ]
)

# Slide 9: Security Features
add_content_slide(prs, "Security & Compliance", [
    "🔒 JWT Authentication with 7-day token expiration",
    "🔒 bcrypt Password Hashing",
    "🔒 CORS Protection & Helmet.js Security Headers",
    "🔒 Input Validation & Sanitization",
    "🔒 HTTPS/SSL Encryption",
    "🔒 Role-Based Access Control",
    "🔒 HIPAA & GDPR Compliant"
])

# Slide 10: Deployment Options
add_two_column_slide(prs, "Deployment Options",
    "AWS Amplify",
    [
        "⏱️  5 minutes setup",
        "💰 Free tier available",
        "🎯 Minimal effort",
        "🔗 Shareable link",
        "✅ Recommended"
    ],
    "Alternative Options",
    [
        "Heroku: 3 minutes, $7-50/mo",
        "AWS EC2: 30 min, $10-50/mo",
        "Docker: Full control",
        "On-premise: Enterprise"
    ]
)

# Slide 11: Market Opportunity
add_two_column_slide(prs, "Market Opportunity",
    "Target Market",
    [
        "Medical device companies",
        "Healthcare IT vendors",
        "Pharmaceutical companies",
        "Hospital IT departments",
        "Regulatory consulting firms"
    ],
    "Market Size",
    [
        "Global QA market: $50B+",
        "Healthcare compliance: $5B+",
        "Test automation TAM: $500M+",
        "Growing 15% annually",
        "High compliance requirements"
    ]
)

# Slide 12: Pricing Model
add_content_slide(prs, "Pricing Model", [
    "🆓 Free Tier: 5 requirements/month, basic validation",
    "💼 Professional: $99/month - Unlimited, all standards, ALM integration",
    "🏢 Enterprise: Custom pricing - Dedicated instance, priority support, SLA",
    "",
    "✓ 14-day free trial for all tiers",
    "✓ No credit card required to start"
])

# Slide 13: Roadmap
add_two_column_slide(prs, "Product Roadmap",
    "Phase 1-2 (Now - Q1 2025)",
    [
        "✅ Document parsing",
        "✅ AI test generation",
        "✅ Compliance validation",
        "🔄 Advanced analytics",
        "🔄 Bulk operations"
    ],
    "Phase 3-4 (Q2-Q3 2025)",
    [
        "🔮 ML optimization",
        "🔮 Predictive compliance",
        "🔮 Test execution",
        "🔮 Mobile app",
        "🔮 API marketplace"
    ]
)

# Slide 14: Success Metrics
add_two_column_slide(prs, "Success Metrics",
    "User Adoption",
    [
        "Year 1: 1,000 users",
        "Year 2: 10,000 users",
        "Year 3: 50,000+ users",
        "Target NPS: 50+",
        "Retention: 90%+"
    ],
    "Revenue Targets",
    [
        "Year 1: $500K",
        "Year 2: $2M",
        "Year 3: $10M+",
        "Freemium model",
        "Enterprise deals"
    ]
)

# Slide 15: Getting Started
add_content_slide(prs, "Getting Started", [
    "👥 For Users: Visit healthcare-test-generator.com → Sign up → Upload requirement → Generate tests",
    "👨‍💻 For Developers: Clone repo → npm install → Set .env → npm run server",
    "🏢 For Enterprises: Contact sales → Schedule demo → 14-day trial → Dedicated support",
    "",
    "📧 Contact: info@healthcare-test-generator.com",
    "🌐 Website: healthcare-test-generator.com"
])

# Slide 16: Call to Action
slide = prs.slides.add_slide(prs.slide_layouts[6])
background = slide.background
fill = background.fill
fill.solid()
fill.fore_color.rgb = ACCENT_GREEN

# Add main text
main_box = slide.shapes.add_textbox(Inches(0.5), Inches(2.5), Inches(9), Inches(2))
main_frame = main_box.text_frame
main_frame.word_wrap = True
p = main_frame.paragraphs[0]
p.text = "Transform Healthcare Software Quality"
p.font.size = Pt(54)
p.font.bold = True
p.font.color.rgb = WHITE
p.alignment = PP_ALIGN.CENTER

# Add subtitle
sub_box = slide.shapes.add_textbox(Inches(0.5), Inches(4.5), Inches(9), Inches(2))
sub_frame = sub_box.text_frame
sub_frame.word_wrap = True
p = sub_frame.paragraphs[0]
p.text = "Join us in revolutionizing healthcare test automation"
p.font.size = Pt(32)
p.font.color.rgb = WHITE
p.alignment = PP_ALIGN.CENTER

# Save presentation
output_path = "/Users/isha.isha/Desktop/in.co.chat-random/CascadeProjects/windsurf-project/healthcare-test-generator/Healthcare_Test_Generator_Presentation.pptx"
prs.save(output_path)
print(f"✅ Presentation created successfully!")
print(f"📁 Location: {output_path}")
print(f"📊 Total slides: {len(prs.slides)}")
