"use client"

import { useFormStatus } from "react-dom";

export default function FormSubmittingButton() {
    const { pending, data, method, action } = useFormStatus();
    return <button type="submit" disabled={pending}>
        {pending ? "Submitting..." : "share Meal"}
    </button>

}