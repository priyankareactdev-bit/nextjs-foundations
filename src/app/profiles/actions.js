"use server";

export async function updateProfile(formData) {
  const email = formData.get("email");

  console.log("Updating email:", email);
}
