import sql from "better-sqlite3";;
import slugify from "slugify"
import xss from "xss";
import fs from "fs";

const db = sql("meals.db");

export async function getMeals() {
    await new Promise((resolve) => setTimeout(resolve, 500));
    // throw new Error("Failed to fetch data")
    return db.prepare("SELECT * FROM Meals").all();
}

export async function getMeal(slug) {
    return db.prepare('SELECT * FROM meals WHERE slug = ?').get(slug);
    // return db.prepare('SELECT * FROM Meals WHERE slug = ?').get(slug);
}

export async function saveMeal(meal) {
    meal.slug = slugify(meal.title, { lower: true });
    meal.instructions = xss(meal.instructions);

    const imageFile = meal.image;

    // 1. Convert the file into an ArrayBuffer safely using await
    const arrayBuffer = await imageFile.arrayBuffer();

    // 2. Convert the ArrayBuffer to a Node.js Buffer so 'fs' can write it
    const buffer = Buffer.from(arrayBuffer);

    // 3. Save it to your public folder (example)
    const extension = imageFile.name.split('.').pop();
    const fileName = `${Date.now()}.${extension}`;
    const stream = fs.createWriteStream(`public/images/${fileName}`);

    stream.write(buffer, (error) => {
        if (error) {
            throw new Error('Saving image failed!');
        }
    });

    // Update the meal object path to save in your DB
    meal.image = `/images/${fileName}`;

    db.prepare(`
        INSERT INTO meals
        (title, summary, creator, creator_email, image, instructions, slug)
        VALUES(
        @title, 
        @summary, 
        @creator, 
        @creator_email, 
        @image, 
        @instructions,
        @slug)
        `).run(meal)
}
