"use client"
import { useRef, useState } from "react"
import classes from "./image-picker.module.css"
import Image from "next/image"

export default function ImagePicker({ label, name }) {
    const [pickImage, setPickImage] = useState(null)
    const imageInput = useRef()
    const handleChangeFile = (event) => {
        console.log(event.target.files)
        const file = event.target.files[0];

        if (!file) return;

        const fileReader = new FileReader();
        fileReader.onload = () => {
            console.log(fileReader.result)
            setPickImage(fileReader.result)
        }

        fileReader.readAsDataURL(file)
    }
    const handleClick = () => {
        imageInput.current.click()
    }

    return (<div className={classes.picker}>
        <label htmlFor={name}>{label}</label>
        <div className={classes.controls}>
            <div className={classes.preview}>
                {!pickImage ? <p>No Image</p> : <Image src={pickImage} alt="your selected image" fill />}
            </div>
            <input className={classes.input} type="file" onChange={handleChangeFile} id={name} ref={imageInput} accept="image/png, image/jpeg" name={name} />
            <button type="button" onClick={handleClick} className={classes.button}>Pick an Image</button>
        </div>
    </div>)
}