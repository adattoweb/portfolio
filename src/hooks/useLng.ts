"use client"
import { useParams } from "next/navigation"

export function useLng() {
   const params = useParams<{ lng: string }>()
   return params.lng
}
