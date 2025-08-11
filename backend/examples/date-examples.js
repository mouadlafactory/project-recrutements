// Example of how getRandomDate works
const getRandomDate = () => {
  // 1. Get current date and time
  const end = new Date();  // Example: 2024-03-14 15:30:00
  const start = new Date();
  
  // 2. Set start date to 7 days ago
  start.setDate(end.getDate() - 7);  // Example: 2024-03-07 15:30:00
  
  // 3. Generate random timestamp between start and end
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
};

// Let's demonstrate with some examples:
console.log("Current date:", new Date().toISOString());

// Generate 5 random dates
console.log("\nGenerating 5 random dates within the last 7 days:");
for (let i = 0; i < 5; i++) {
  const randomDate = getRandomDate();
  console.log(`Random Date ${i + 1}:`, randomDate.toISOString());
}

// Example of how this is used in the seeder:
const applicantExample = {
  nom: "Sarah Bennani",
  email: "sarah.bennani123@email.com",
  niveau: "Bac+3",
  domaine: "Développement Web",
  status: "En attente",
  createdAt: getRandomDate(),  // Random date within last 7 days
  updatedAt: getRandomDate()
};

console.log("\nExample Applicant:", applicantExample);

// Understanding the math:
const now = new Date();
const sevenDaysAgo = new Date(now);
sevenDaysAgo.setDate(now.getDate() - 7);

console.log("\nUnderstanding the time range:");
console.log("Start time (7 days ago):", sevenDaysAgo.toISOString());
console.log("End time (now):", now.toISOString());

// Example time difference calculation
const timeDiff = now.getTime() - sevenDaysAgo.getTime();  // Difference in milliseconds
console.log("\nTime range in:");
console.log("Milliseconds:", timeDiff);
console.log("Seconds:", Math.floor(timeDiff / 1000));
console.log("Minutes:", Math.floor(timeDiff / (1000 * 60)));
console.log("Hours:", Math.floor(timeDiff / (1000 * 60 * 60)));
console.log("Days:", Math.floor(timeDiff / (1000 * 60 * 60 * 24)));