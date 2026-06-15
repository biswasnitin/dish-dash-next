"use server";

import { redirect } from "next/navigation";
import { saveMeal } from "./meals";
import { revalidatePath } from "next/cache";

export default async function shareMealAction(previous, formData) {
    const isValidInput = (text) => {
        return !text || text.trim() === ""
    }
    const meal = {
        title: formData.get("title"),
        creator: formData.get("name"),
        creator_email: formData.get("email"),
        summary: formData.get("summary"),
        instructions: formData.get("instructions"),
        image: formData.get("image")
    }

    if (isValidInput(meal.title) || isValidInput(meal.name) || isValidInput(meal.email) || isValidInput(meal.summary) || isValidInput(meal.instructions) || isValidInput(image) || !meal.email.include("@")) {
        return { message: "invalid input values" }
    }

    await saveMeal(meal);
    revalidatePath("meals");
    redirect('/meals');
}