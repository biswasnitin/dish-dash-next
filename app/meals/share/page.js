"use client";

import shareMealAction from '@/lib/action';
import ImagePicker from '../image-picker';
import classes from './page.module.css';
import FormSubmittingButton from '../form-submitting-button';
import { useFormState } from 'react-dom';

export default function ShareMealPage() {
    const [state, formState] = useFormState(shareMealAction, { message: null })
    return (
        <>
            <header className={classes.header}>
                <h1>
                    Share your <span className={classes.highlight}>favorite meal</span>
                </h1>
                <p>Or any other meal you feel needs sharing!</p>
            </header>
            <main className={classes.main}>
                <form className={classes.form} action={formState}>
                    <div className={classes.row}>
                        <p>
                            <label htmlFor="name">Your name</label>
                            <input type="text" id="name" name="name" />
                        </p>
                        <p>
                            <label htmlFor="email">Your email</label>
                            <input type="email" id="email" name="email" />
                        </p>
                    </div>
                    <p>
                        <label htmlFor="title">Title</label>
                        <input type="text" id="title" name="title" />
                    </p>
                    <p>
                        <label htmlFor="summary">Short Summary</label>
                        <input type="text" id="summary" name="summary" />
                    </p>
                    <p>
                        <label htmlFor="instructions">Instructions</label>
                        <textarea
                            id="instructions"
                            name="instructions"
                            rows="10"

                        ></textarea>
                    </p>
                    <ImagePicker label="your image" name="image" />
                    {state.message && <p>{state.message}</p>}
                    <p className={classes.actions}>
                        {/* <button type="submit">Share Meal</button> */}
                        <FormSubmittingButton />
                    </p>
                </form>
            </main>
        </>
    );
}