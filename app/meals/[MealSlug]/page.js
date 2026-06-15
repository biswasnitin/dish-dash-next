import Image from "next/image"
import classes from "./page.module.css"
import { getMeal } from "@/lib/meals"

export default async function MealDetailPage({ params }) {
    const meal = await getMeal(params.MealSlug);
    meal.instructions = meal.instructions.replace(/\n/g, "</br>");
    return <>
        <header className={classes.header}>
            <div className={classes.image}>
                <Image fill src={meal.image} />
            </div>
            <div className={classes.hearerText}>
                <h1>title</h1>
                <p className={classes.creator}>by:{meal.creator} <a href={`mailto:${`email`}`}>{meal.creator_email}</a></p>
                <p className={classes.summary}>{meal.summary}</p>
            </div>
        </header>
        <main className={classes.main}>
            <p className={classes.instructions} dangerouslySetInnerHTML={{ __html: meal.instructions }}></p>
        </main>
    </>
}