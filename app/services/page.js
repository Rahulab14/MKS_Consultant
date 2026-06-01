"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import Home2 from "../home1/components1/Home2";


export default function ServicesPage() {
  return (
    <div style={{ padding: 40 }}>
      <h1>Our Services</h1>
      <p>Service details will be added here.</p>
      <Home2/>
    </div>
  );
}
