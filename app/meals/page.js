import Link from "next/link";
import classes from "./page.module.css";
import MealsGrid from "./meal-grid";
import { getMeals } from "@/lib/meals";
import { Suspense } from "react";

export async function Meals() {
    const meals = await getMeals();
    return <MealsGrid meals={meals} />
}


export default async function MealsPage() {

    return <>
        <header className={classes.header}>
            <h1>delicious meal created
                <span className={classes.highlight}> by you</span>
            </h1>
            <p>choose your favorite recipe and cook by you. it is easy and fun</p>
            <p className={classes.cta}>
                <Link href="/meals/share">share your favorite recipe</Link>
            </p>
        </header>
        <main className={classes.main}>
            <Suspense fallback={<p className={classes.loading}>Meals Data is fetching</p>}>
                <Meals />
            </Suspense>
        </main>
    </>
}