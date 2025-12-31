export const uploadImage = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file);
  // এখানে key অবশ্যই "upload_preset" হতে হবে, আপনার স্ক্রিনশটে "my_upload_preset" লেখা ছিল
formData.append("upload_preset", "my_upload_preset"); // এখানে কী-ওয়ার্ডটি অবশ্যই "upload_preset" হতে হবে
  
  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/drlxmcwtd/image/upload`,
      {
        method: "POST",
        body: formData,
      }
    );
    
    const data = await response.json();
    
    if (data.secure_url) {
      return data.secure_url; // এটি আপনাকে ছবির সঠিক লিঙ্ক দিবে
    } else {
      console.error("Upload failed details:", data);
      return null;
    }
  } catch (error) {
    console.error("Cloudinary Upload Error:", error);
    return null;
  }
};