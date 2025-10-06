"use client"

import styles from "./page.module.css"
import animateStyles from "@/styles/animation.module.css"
import { SubmitHandler, useForm } from "react-hook-form"

interface LoginProps {
    params: {
        lang: string
    }
}

interface IForm {
    "username": string
    "password": string
}

export default function Login({ params }:LoginProps) {
    const lang = params.lang
    const { register, handleSubmit, formState } = useForm<IForm>({
        mode: 'onChange', // коли буде відображатись помилка, зазвичай при натисненні на кнопку
    })

    const usernameError = formState.errors?.username?.message
    const passwordError = formState.errors?.password?.message

    const onSubmit:SubmitHandler<IForm> = (data) => {
        console.log(data)
    }
    return (
        <div className={styles.page}>
            <div className={`${styles.wrapper} ${animateStyles.slide} ${animateStyles.delay04}`}>
                <h2 className={styles.header}>{lang === "en" ? "Login" : "Вхід"}</h2>
                <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
                    <div className={styles.input__wrapper}>
                        <label htmlFor="username" className={styles.label}>{lang === "en" ? "Username" : "Нікнейм"}</label>
                        <input className={styles.input} type="text" id="username" {...register('username', {required: lang === "en" ? "This field is required" : "Це поле є обов'язковим"})} autoComplete="off" />
                        {usernameError && <p className={styles.error}>{usernameError}</p>}
                    </div>
                    <div className={styles.input__wrapper}>
                        <label htmlFor="password" className={styles.label}>{lang === "en" ? "Password" : "Пароль"}</label>
                        <input className={styles.input} type="password"id="password" {...register('password', {required: lang === "en" ? "This field is required" : "Це поле є обов'язковим"})}/>
                        {passwordError && <p className={styles.error}>{passwordError}</p>}
                    </div>
                    <button className={styles.button} type="submit">{lang === "en" ? "Login" : "Увійти"}</button>
                </form>
            </div>
        </div>
    )
}