export const aiService = {
  suggestTasks: async (userContext) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1200));

    // Mock response based on input (simple heuristic for now)
    const context = userContext.toLowerCase();
    
    // Helper to randomize priority
    const priorities = ["High", "Medium", "Low"];
    const getPriority = () => priorities[Math.floor(Math.random() * priorities.length)];

    if (context.includes("party") || context.includes("birthday") || context.includes("celebration")) {
      return [
        { title: "Buy a cake 🎂", priority: "High" },
        { title: "Send invitations 💌", priority: "High" },
        { title: "Decorate the venue 🎈", priority: "Medium" },
        { title: "Prepare playlist 🎵", priority: "Low" },
        { title: "Order food & drinks 🍕", priority: "High" },
        { title: "Pick up party favors 🎁", priority: "Low" }
      ];
    }
    if (context.includes("genai") || context.includes("chatgpt") || context.includes("llm") || context.includes("openai") || context.includes("prompt")) {
  return [
    { title: "Learn prompt engineering basics ✍️", priority: "High" },
    { title: "Study how LLMs work (Tokens, Attention) 🧠", priority: "Medium" },
    { title: "Build a chatbot UI using React ⚛️", priority: "High" },
    { title: "Connect OpenAI API / Gemini API 🔗", priority: "High" },
    { title: "Add chat history storage (MongoDB/Firebase) 🗄️", priority: "Medium" },
    { title: "Implement rate limiting & security 🔐", priority: "High" },
    { title: "Deploy AI chatbot project 🚀", priority: "Medium" },
    { title: "Add voice input/output feature 🎙️", priority: "Low" }
  ];
}
if (context.includes("ai") || context.includes("machine learning") || context.includes("ml") || context.includes("deep learning")) {
  return [
    { title: "Learn ML basics (Supervised vs Unsupervised) 🤖", priority: "High" },
    { title: "Revise Python + NumPy + Pandas 🐍", priority: "High" },
    { title: "Study Linear Regression & Logistic Regression 📈", priority: "High" },
    { title: "Practice ML problems on Kaggle 🏆", priority: "Medium" },
    { title: "Learn model evaluation (Accuracy, Precision, Recall) 📊", priority: "Medium" },
    { title: "Build a mini ML project (Spam Detector / House Price) 🛠️", priority: "High" },
    { title: "Learn Neural Networks basics 🧠", priority: "Medium" },
    { title: "Explore deployment (Flask/FastAPI + Render) 🚀", priority: "Low" }
  ];
}


if (context.includes("dsa") || context.includes("leetcode") || context.includes("coding") || context.includes("problem solving")) {
  return [
    { title: "Solve 2 LeetCode questions today 💻", priority: "High" },
    { title: "Revise Arrays & Strings 🔁", priority: "High" },
    { title: "Practice Binary Search problems 🔍", priority: "Medium" },
    { title: "Learn Stack & Queue concepts 📚", priority: "Medium" },
    { title: "Revise Recursion basics ♻️", priority: "High" },
    { title: "Practice Sliding Window technique 🪟", priority: "High" },
    { title: "Analyze time complexity of solutions ⏱️", priority: "Medium" },
    { title: "Make notes of patterns learned 📝", priority: "Low" }
  ];
}

if (context.includes("exam") || context.includes("test") || context.includes("preparation") || context.includes("revision")) {
  return [
    { title: "Make a study timetable 📅", priority: "High" },
    { title: "Revise important chapters 📖", priority: "High" },
    { title: "Solve previous year papers 📄", priority: "High" },
    { title: "Practice mock test ⏳", priority: "Medium" },
    { title: "Write short notes for quick revision 📝", priority: "Medium" },
    { title: "Focus on weak topics ⚠️", priority: "High" },
    { title: "Take breaks & avoid burnout 😴", priority: "Low" }
  ];
}

if (context.includes("portfolio") || context.includes("resume") || context.includes("cv") || context.includes("linkedin")) {
  return [
    { title: "Update resume with latest projects 📄", priority: "High" },
    { title: "Add strong project descriptions 🛠️", priority: "High" },
    { title: "Improve LinkedIn profile headline 💼", priority: "Medium" },
    { title: "Add achievements & certifications 🏅", priority: "Medium" },
    { title: "Upload portfolio projects with live links 🌐", priority: "High" },
    { title: "Optimize portfolio UI/UX 🎨", priority: "Medium" },
    { title: "Write a professional About section ✍️", priority: "Low" }
  ];
}

if (context.includes("job") || context.includes("placement") || context.includes("interview") || context.includes("company")) {
  return [
    { title: "Revise core CS subjects (OS, DBMS, CN) 📚", priority: "High" },
    { title: "Practice HR interview questions 🗣️", priority: "Medium" },
    { title: "Solve 3 DSA questions daily ⚡", priority: "High" },
    { title: "Prepare project explanation pitch 🎤", priority: "High" },
    { title: "Update resume for ATS optimization ✅", priority: "High" },
    { title: "Apply to 5 jobs today 📩", priority: "Medium" },
    { title: "Mock interview with friend/AI 🤝", priority: "Low" }
  ];
}

    
if (context.includes("react") || context.includes("frontend") || context.includes("tailwind") || context.includes("ui")) {
  return [
    { title: "Build 1 React component today ⚛️", priority: "High" },
    { title: "Practice useState and props 🔁", priority: "High" },
    { title: "Learn useEffect with examples ⚡", priority: "High" },
    { title: "Make UI responsive for mobile 📱", priority: "Medium" },
    { title: "Add animations using Framer Motion 🎬", priority: "Low" },
    { title: "Improve CSS and Tailwind design 🎨", priority: "Medium" },
    { title: "Deploy project on Netlify/Vercel 🚀", priority: "Medium" }
  ];
}
if (context.includes("backend") || context.includes("api") || context.includes("node") || context.includes("database")) {
  return [
    { title: "Setup Express server 🚀", priority: "High" },
    { title: "Design MongoDB schema 🗄️", priority: "High" },
    { title: "Implement JWT authentication 🔐", priority: "High" },
    { title: "Create CRUD APIs for tasks 📌", priority: "High" },
    { title: "Add validation with Zod/Joi ✅", priority: "Medium" },
    { title: "Test API using Postman 🧪", priority: "Medium" },
    { title: "Deploy backend on Render/Vercel 🌍", priority: "Low" }
  ];
}

if (context.includes("startup") || context.includes("business") || context.includes("idea") || context.includes("company")) {
  return [
    { title: "Validate idea with market research 🔍", priority: "High" },
    { title: "Define target audience 🎯", priority: "High" },
    { title: "Create MVP feature list 🛠️", priority: "High" },
    { title: "Plan pricing strategy 💰", priority: "Medium" },
    { title: "Build a landing page 🌐", priority: "Medium" },
    { title: "Promote on social media 📢", priority: "Low" },
    { title: "Track progress weekly 📈", priority: "Low" }
  ];
}
if (context.includes("freelance") || context.includes("client") || context.includes("project work") || context.includes("gig")) {
  return [
    { title: "Create strong Fiverr/Upwork profile 💼", priority: "High" },
    { title: "Build 2 demo projects for portfolio 🛠️", priority: "High" },
    { title: "Write proposal template ✍️", priority: "Medium" },
    { title: "Find and apply to 10 gigs 📩", priority: "High" },
    { title: "Improve communication & negotiation skills 🗣️", priority: "Medium" },
    { title: "Set clear pricing structure 💰", priority: "Medium" },
    { title: "Deliver work on time ⏳", priority: "High" }
  ];
}

if (context.includes("productive") || context.includes("routine") || context.includes("discipline") || context.includes("focus")) {
  return [
    { title: "Plan your day in a to-do list 📝", priority: "High" },
    { title: "Set 3 main goals for today 🎯", priority: "High" },
    { title: "Avoid distractions (no social media) 🚫", priority: "Medium" },
    { title: "Do 1 deep work session (90 min) 🧠", priority: "High" },
    { title: "Track habits daily ✅", priority: "Medium" },
    { title: "Sleep on time 😴", priority: "High" },
    { title: "Review progress at night 🌙", priority: "Low" }
  ];
}
if (context.includes("gym") || context.includes("fitness") || context.includes("workout") || context.includes("health")) {
  return [
    { title: "Complete workout session 🏋️", priority: "High" },
    { title: "Drink 3L water 💧", priority: "High" },
    { title: "Meal prep healthy food 🥗", priority: "Medium" },
    { title: "Track calories and protein 🍗", priority: "Medium" },
    { title: "Do 20 min cardio 🏃", priority: "Medium" },
    { title: "Sleep 7-8 hours 😴", priority: "High" },
    { title: "Stretch and mobility session 🧘", priority: "Low" }
  ];
}
if (context.includes("money") || context.includes("finance") || context.includes("saving") || context.includes("budget")) {
  return [
    { title: "Track expenses for today 💸", priority: "High" },
    { title: "Create monthly budget plan 📊", priority: "High" },
    { title: "Cut unnecessary subscriptions ✂️", priority: "Medium" },
    { title: "Save at least 20% of income 🏦", priority: "High" },
    { title: "Learn basics of investing 📈", priority: "Medium" },
    { title: "Pay pending bills on time 🧾", priority: "High" },
    { title: "Set a financial goal 🎯", priority: "Low" }
  ];
}
if (context.includes("relationship") || context.includes("crush") || context.includes("girlfriend") || context.includes("boyfriend")) {
  return [
    { title: "Plan a quality conversation 🗣️", priority: "High" },
    { title: "Send a thoughtful message 💌", priority: "Medium" },
    { title: "Spend time together (call/meet) ❤️", priority: "High" },
    { title: "Give a small surprise 🎁", priority: "Low" },
    { title: "Avoid unnecessary arguments 🚫", priority: "High" },
    { title: "Be consistent & supportive 🤝", priority: "High" },
    { title: "Plan a future date idea 🍽️", priority: "Medium" }
  ];
}
if (context.includes("college") || context.includes("assignment") || context.includes("project") || context.includes("submission")) {
  return [
    { title: "Read assignment requirements carefully 📄", priority: "High" },
    { title: "Make outline of solution 📝", priority: "High" },
    { title: "Collect resources and references 📚", priority: "Medium" },
    { title: "Start writing/report making ✍️", priority: "High" },
    { title: "Complete coding/implementation 💻", priority: "High" },
    { title: "Make PPT for presentation 📊", priority: "Medium" },
    { title: "Submit before deadline ⏳", priority: "High" }
  ];
}
if (context.includes("shopping") || context.includes("buy") || context.includes("purchase") || context.includes("order")) {
  return [
    { title: "Make shopping list 📝", priority: "High" },
    { title: "Compare prices online 💰", priority: "Medium" },
    { title: "Check reviews & ratings ⭐", priority: "High" },
    { title: "Look for discounts/coupons 🏷️", priority: "Low" },
    { title: "Place order safely 🛒", priority: "High" },
    { title: "Track delivery status 🚚", priority: "Medium" },
    { title: "Verify product after delivery ✅", priority: "Medium" }
  ];
}

if (context.includes("cook") || context.includes("cooking") || context.includes("food") || context.includes("recipe")) {
  return [
    { title: "Decide recipe to cook 🍲", priority: "High" },
    { title: "Check ingredients availability 🧂", priority: "High" },
    { title: "Buy missing groceries 🛒", priority: "Medium" },
    { title: "Prepare ingredients (cut/chop) 🔪", priority: "Medium" },
    { title: "Cook and taste test 😋", priority: "High" },
    { title: "Serve and enjoy 🍽️", priority: "Low" },
    { title: "Clean kitchen after cooking 🧽", priority: "High" }
  ];
}

if (context.includes("travel") || context.includes("trip") || context.includes("vacation") || context.includes("tour")) {
  return [
    { title: "Choose destination 🌍", priority: "High" },
    { title: "Book train/flight tickets ✈️", priority: "High" },
    { title: "Reserve hotel or Airbnb 🏨", priority: "High" },
    { title: "Plan itinerary 🗺️", priority: "Medium" },
    { title: "Pack clothes and essentials 🎒", priority: "Medium" },
    { title: "Carry documents & ID 🪪", priority: "High" },
    { title: "Enjoy trip and click photos 📸", priority: "Low" }
  ];
}

if (context.includes("gaming") || context.includes("stream") || context.includes("youtube") || context.includes("content")) {
  return [
    { title: "Plan content idea 🎥", priority: "High" },
    { title: "Record gameplay footage 🎮", priority: "High" },
    { title: "Edit video with good cuts ✂️", priority: "High" },
    { title: "Add thumbnails and title 🖼️", priority: "Medium" },
    { title: "Upload and optimize tags 🔍", priority: "Medium" },
    { title: "Promote on Instagram/Shorts 📢", priority: "Low" },
    { title: "Analyze views and improve 📊", priority: "Medium" }
  ];
}

if (context.includes("clean") || context.includes("room") || context.includes("organize") || context.includes("setup")) {
  return [
    { title: "Clean desk and remove clutter 🧹", priority: "High" },
    { title: "Organize wardrobe 👕", priority: "Medium" },
    { title: "Throw out waste 🗑️", priority: "High" },
    { title: "Wipe surfaces and dust 🧽", priority: "Medium" },
    { title: "Arrange books and notes 📚", priority: "Low" },
    { title: "Change bedsheet 🛏️", priority: "Medium" },
    { title: "Make room smell fresh 🌿", priority: "Low" }
  ];
}

if (context.includes("stress") || context.includes("anxiety") || context.includes("mental") || context.includes("meditation")) {
  return [
    { title: "Do 10 min breathing exercise 🌬️", priority: "High" },
    { title: "Take a short walk outside 🚶", priority: "Medium" },
    { title: "Write thoughts in journal 📓", priority: "Medium" },
    { title: "Avoid phone for 1 hour 📵", priority: "Low" },
    { title: "Listen to calming music 🎶", priority: "Low" },
    { title: "Sleep early and rest properly 😴", priority: "High" },
    { title: "Talk to someone if needed 🗣️", priority: "High" }
  ];
}


if (context.includes("saas") || context.includes("startup app") || context.includes("web app") || context.includes("project")) {
  return [
    { title: "Define app features & MVP 🔥", priority: "High" },
    { title: "Create UI wireframe 🎨", priority: "High" },
    { title: "Setup frontend + backend structure ⚛️", priority: "High" },
    { title: "Implement authentication system 🔐", priority: "High" },
    { title: "Build core functionality ⚙️", priority: "High" },
    { title: "Add payment integration (Stripe/Razorpay) 💳", priority: "Medium" },
    { title: "Deploy app online 🚀", priority: "Medium" },
    { title: "Fix bugs & improve performance 🐛", priority: "Low" }
  ];
}


    if (context.includes("website") || context.includes("app") || context.includes("code") || context.includes("develop")) {
      return [
        { title: "Design database schema 🗄️", priority: "High" },
        { title: "Setup React project ⚛️", priority: "High" },
        { title: "Implement authentication 🔐", priority: "High" },
        { title: "Deploy to Vercel/Netlify 🚀", priority: "Medium" },
        { title: "Write unit tests 🧪", priority: "Medium" },
        { title: "Fix responsive layout 📱", priority: "Low" }
      ];
    }

    if (context.includes("study") || context.includes("learn") || context.includes("exam")) {
      return [
        { title: "Read documentation/textbook 📖", priority: "High" },
        { title: "Watch tutorial/lecture video 📺", priority: "Medium" },
        { title: "Build a practice project 🛠️", priority: "High" },
        { title: "Review notes & flashcards 📝", priority: "Low" },
        { title: "Take a practice quiz ✍️", priority: "Medium" }
      ];
    }

    if (context.includes("trip") || context.includes("travel") || context.includes("vacation")) {
      return [
        { title: "Book flights ✈️", priority: "High" },
        { title: "Reserve hotel/Airbnb 🏨", priority: "High" },
        { title: "Pack suitcase 🧳", priority: "Medium" },
        { title: "Check visa requirements 🛂", priority: "High" },
        { title: "Plan itinerary 🗺️", priority: "Low" }
      ];
    }

    if (context.includes("fitness") || context.includes("workout") || context.includes("gym")) {
      return [
        { title: "Leg day workout 🏋️", priority: "High" },
        { title: "Meal prep for the week 🥗", priority: "Medium" },
        { title: "30 min cardio run 🏃", priority: "Medium" },
        { title: "Buy supplements/protein 🥤", priority: "Low" }
      ];
    }

    // Default general suggestions if no keywords match
    return [
      { title: `Research "${userContext}" 🔍`, priority: "High" },
      { title: "Draft outline & goals 📝", priority: "Medium" },
      { title: "Break down into smaller milestones 🧱", priority: "High" },
      { title: "Review progress weekly 📅", priority: "Medium" },
      { title: "Finalize and polish ✨", priority: "Low" }
    ];
  }
};
