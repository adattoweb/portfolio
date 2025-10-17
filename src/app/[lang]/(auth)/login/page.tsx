"use client"

import styles from "./page.module.css"
import animateStyles from "@/styles/animation.module.css"
import { SubmitHandler, useForm } from "react-hook-form"

import * as React from "react"

interface LoginParams {
lang: string;
}
  
interface LoginProps {
params: Promise<LoginParams>;
}

interface IForm {
    "username": string
    "password": string
}

export default function Login({ params }:LoginProps) {
    const { lang } = React.use(params);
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
                    <div className={styles.form__content}>
                        <div className={styles.input__wrapper}>
                            <input className={styles.input} type="text" id="username" placeholder={lang === "en" ? "Username" : "Нікнейм"} {...register('username', {required: lang === "en" ? "This field is required" : "Це поле є обов'язковим"})} autoComplete="off" />
                            {usernameError && <p className={styles.error}>{usernameError}</p>}
                        </div>
                        <div className={styles.input__wrapper}>
                            <input className={styles.input} type="password"id="password" placeholder={lang === "en" ? "Password" : "Пароль"} {...register('password', {required: lang === "en" ? "This field is required" : "Це поле є обов'язковим"})}/>
                            {passwordError && <p className={styles.error}>{passwordError}</p>}
                        </div>
                    </div>
                    <button className={styles.button}>{lang === "en" ? "Login" : "Увійти"}</button>
                </form>
            </div>
        </div>
    )
}