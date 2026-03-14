// Seed data utility for demo purposes
export const seedSampleMessages = () => {
  const existingMessages = localStorage.getItem('armyMessages');
  
  // Only seed if no messages exist
  if (!existingMessages || JSON.parse(existingMessages).length === 0) {
    const sampleMessages = [
      {
        id: 1,
        fullName: "Rajesh Kumar",
        mobile: "9876543210",
        email: "rajesh.kumar@email.com",
        message: "Thank you for your brave service to our nation. Your dedication and sacrifice inspire us all. Jai Hind!",
        status: "approved",
        submittedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 2,
        fullName: "Priya Sharma",
        mobile: "9876543211",
        email: "priya.sharma@email.com",
        message: "We sleep peacefully because you stand guard. Your courage and commitment to protecting our country is truly admirable. Thank you from the bottom of my heart.",
        status: "approved",
        submittedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 3,
        fullName: "Amit Patel",
        mobile: "9876543212",
        email: "amit.patel@email.com",
        message: "Your selfless service and unwavering dedication to our motherland fills our hearts with pride. May you always stay safe and strong. Jai Hind!",
        status: "pending",
        submittedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 4,
        fullName: "Sneha Reddy",
        mobile: "9876543213",
        email: "sneha.reddy@email.com",
        message: "Words cannot express the gratitude we feel for your service. You are the true heroes of our nation. Stay blessed and stay strong!",
        status: "pending",
        submittedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 5,
        fullName: "Vikram Singh",
        mobile: "9876543214",
        email: "vikram.singh@email.com",
        message: "Your bravery and sacrifice are the pillars of our freedom. Thank you for protecting our borders and keeping us safe. We are forever grateful.",
        status: "approved",
        submittedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
      }
    ];
    
    localStorage.setItem('armyMessages', JSON.stringify(sampleMessages));
  }
};
