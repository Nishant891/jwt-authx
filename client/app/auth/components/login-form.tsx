"use client";
import React from 'react';
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { LoginFormSchema } from '@/schemas/schemas';
import { CardWrapper } from './card-wrapper';
import { FormError } from './form-error';
import { FormSucess } from './form-sucess';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import axios, { AxiosResponse } from 'axios';
import { useState } from 'react';

export interface User {
  username?: string;
  email: string;
  password: string;
}

export const LoginForm = () => {
  const router = useRouter();
  const form = useForm<z.infer<typeof LoginFormSchema>>({
    resolver: zodResolver(LoginFormSchema),
    defaultValues: {
      email: "",
      password: ""
    },
  })
  const isPending = form.formState.isSubmitting;
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (values : User) => {
    try {
      const response : AxiosResponse = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URI}/login`, {
          ...values
      }, { withCredentials: true });
      setErrorMessage("");
      setSuccessMessage(response.data.message);
      router.push("/");
    } catch (error) {
      setErrorMessage(axios.isAxiosError(error) && error.response?.data?.message || "Unable to login");
    }
  }
  const onSubmit = (values : z.infer<typeof LoginFormSchema>) => {
    return handleSubmit(values);
  }
  return (
    <CardWrapper 
    titlelabel = "LOGIN"
    headerlabel="Welcome back!"
    footerlabel = "Don't have an account?"
    footerhref='signup'
    showSocial={true}
    >
      <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username or Email</FormLabel>
              <FormControl>
                <Input disabled={isPending} className='w-full sm:w-[22rem]' placeholder="Your email.." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input disabled={isPending} className='w-full sm:w-[22rem]' type="password" placeholder="Your password.." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button disabled={isPending} className='w-full font-bold py-1' type="submit">Submit</Button>
      </form>
      <FormError message={errorMessage}/>
      <FormSucess message={successMessage}/>
    </Form>
    </CardWrapper>
  )
}

export default LoginForm
