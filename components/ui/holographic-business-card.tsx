"use client";

/**
 * Holographic Business Card.
 * Hover (or touch) to tilt it toward the pointer and catch the foil
 * (see `CARD_EFFECTS`, the `effect` prop).
 * Click, tap, Enter or Space to flip it over.
 */

import { cn } from "@/lib/utils";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { useState, type CSSProperties, type ReactNode } from "react";

/* ---------- Embedded assets ---------- */
const SHARDS_IMG = "data:image/webp;base64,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";
const QR_SVG = `<svg viewBox="-2 -2 33 33" xmlns="http://www.w3.org/2000/svg"><g fill="#171412"><rect x="9.08" y="0.08" width="0.84" height="0.84" rx="0.38"/><rect x="10.08" y="0.08" width="0.84" height="0.84" rx="0.38"/><rect x="12.08" y="0.08" width="0.84" height="0.84" rx="0.38"/><rect x="13.08" y="0.08" width="0.84" height="0.84" rx="0.38"/><rect x="17.08" y="0.08" width="0.84" height="0.84" rx="0.38"/><rect x="18.08" y="0.08" width="0.84" height="0.84" rx="0.38"/><rect x="19.08" y="0.08" width="0.84" height="0.84" rx="0.38"/><rect x="20.08" y="0.08" width="0.84" height="0.84" rx="0.38"/><rect x="8.08" y="1.08" width="0.84" height="0.84" rx="0.38"/><rect x="13.08" y="1.08" width="0.84" height="0.84" rx="0.38"/><rect x="16.08" y="1.08" width="0.84" height="0.84" rx="0.38"/><rect x="17.08" y="1.08" width="0.84" height="0.84" rx="0.38"/><rect x="18.08" y="1.08" width="0.84" height="0.84" rx="0.38"/><rect x="19.08" y="1.08" width="0.84" height="0.84" rx="0.38"/><rect x="13.08" y="2.08" width="0.84" height="0.84" rx="0.38"/><rect x="17.08" y="2.08" width="0.84" height="0.84" rx="0.38"/><rect x="18.08" y="2.08" width="0.84" height="0.84" rx="0.38"/><rect x="20.08" y="2.08" width="0.84" height="0.84" rx="0.38"/><rect x="9.08" y="3.08" width="0.84" height="0.84" rx="0.38"/><rect x="10.08" y="3.08" width="0.84" height="0.84" rx="0.38"/><rect x="12.08" y="3.08" width="0.84" height="0.84" rx="0.38"/><rect x="14.08" y="3.08" width="0.84" height="0.84" rx="0.38"/><rect x="15.08" y="3.08" width="0.84" height="0.84" rx="0.38"/><rect x="16.08" y="3.08" width="0.84" height="0.84" rx="0.38"/><rect x="18.08" y="3.08" width="0.84" height="0.84" rx="0.38"/><rect x="19.08" y="3.08" width="0.84" height="0.84" rx="0.38"/><rect x="9.08" y="4.08" width="0.84" height="0.84" rx="0.38"/><rect x="10.08" y="4.08" width="0.84" height="0.84" rx="0.38"/><rect x="12.08" y="4.08" width="0.84" height="0.84" rx="0.38"/><rect x="13.08" y="4.08" width="0.84" height="0.84" rx="0.38"/><rect x="14.08" y="4.08" width="0.84" height="0.84" rx="0.38"/><rect x="15.08" y="4.08" width="0.84" height="0.84" rx="0.38"/><rect x="18.08" y="4.08" width="0.84" height="0.84" rx="0.38"/><rect x="8.08" y="5.08" width="0.84" height="0.84" rx="0.38"/><rect x="10.08" y="5.08" width="0.84" height="0.84" rx="0.38"/><rect x="12.08" y="5.08" width="0.84" height="0.84" rx="0.38"/><rect x="15.08" y="5.08" width="0.84" height="0.84" rx="0.38"/><rect x="18.08" y="5.08" width="0.84" height="0.84" rx="0.38"/><rect x="19.08" y="5.08" width="0.84" height="0.84" rx="0.38"/><rect x="8.08" y="6.08" width="0.84" height="0.84" rx="0.38"/><rect x="10.08" y="6.08" width="0.84" height="0.84" rx="0.38"/><rect x="12.08" y="6.08" width="0.84" height="0.84" rx="0.38"/><rect x="14.08" y="6.08" width="0.84" height="0.84" rx="0.38"/><rect x="16.08" y="6.08" width="0.84" height="0.84" rx="0.38"/><rect x="18.08" y="6.08" width="0.84" height="0.84" rx="0.38"/><rect x="20.08" y="6.08" width="0.84" height="0.84" rx="0.38"/><rect x="8.08" y="7.08" width="0.84" height="0.84" rx="0.38"/><rect x="10.08" y="7.08" width="0.84" height="0.84" rx="0.38"/><rect x="14.08" y="7.08" width="0.84" height="0.84" rx="0.38"/><rect x="17.08" y="7.08" width="0.84" height="0.84" rx="0.38"/><rect x="4.08" y="8.08" width="0.84" height="0.84" rx="0.38"/><rect x="5.08" y="8.08" width="0.84" height="0.84" rx="0.38"/><rect x="6.08" y="8.08" width="0.84" height="0.84" rx="0.38"/><rect x="7.08" y="8.08" width="0.84" height="0.84" rx="0.38"/><rect x="11.08" y="8.08" width="0.84" height="0.84" rx="0.38"/><rect x="12.08" y="8.08" width="0.84" height="0.84" rx="0.38"/><rect x="13.08" y="8.08" width="0.84" height="0.84" rx="0.38"/><rect x="14.08" y="8.08" width="0.84" height="0.84" rx="0.38"/><rect x="16.08" y="8.08" width="0.84" height="0.84" rx="0.38"/><rect x="18.08" y="8.08" width="0.84" height="0.84" rx="0.38"/><rect x="19.08" y="8.08" width="0.84" height="0.84" rx="0.38"/><rect x="20.08" y="8.08" width="0.84" height="0.84" rx="0.38"/><rect x="22.08" y="8.08" width="0.84" height="0.84" rx="0.38"/><rect x="23.08" y="8.08" width="0.84" height="0.84" rx="0.38"/><rect x="27.08" y="8.08" width="0.84" height="0.84" rx="0.38"/><rect x="1.08" y="9.08" width="0.84" height="0.84" rx="0.38"/><rect x="2.08" y="9.08" width="0.84" height="0.84" rx="0.38"/><rect x="3.08" y="9.08" width="0.84" height="0.84" rx="0.38"/><rect x="4.08" y="9.08" width="0.84" height="0.84" rx="0.38"/><rect x="5.08" y="9.08" width="0.84" height="0.84" rx="0.38"/><rect x="9.08" y="9.08" width="0.84" height="0.84" rx="0.38"/><rect x="10.08" y="9.08" width="0.84" height="0.84" rx="0.38"/><rect x="12.08" y="9.08" width="0.84" height="0.84" rx="0.38"/><rect x="15.08" y="9.08" width="0.84" height="0.84" rx="0.38"/><rect x="16.08" y="9.08" width="0.84" height="0.84" rx="0.38"/><rect x="18.08" y="9.08" width="0.84" height="0.84" rx="0.38"/><rect x="22.08" y="9.08" width="0.84" height="0.84" rx="0.38"/><rect x="23.08" y="9.08" width="0.84" height="0.84" rx="0.38"/><rect x="24.08" y="9.08" width="0.84" height="0.84" rx="0.38"/><rect x="25.08" y="9.08" width="0.84" height="0.84" rx="0.38"/><rect x="27.08" y="9.08" width="0.84" height="0.84" rx="0.38"/><rect x="28.08" y="9.08" width="0.84" height="0.84" rx="0.38"/><rect x="6.08" y="10.08" width="0.84" height="0.84" rx="0.38"/><rect x="7.08" y="10.08" width="0.84" height="0.84" rx="0.38"/><rect x="20.08" y="10.08" width="0.84" height="0.84" rx="0.38"/><rect x="21.08" y="10.08" width="0.84" height="0.84" rx="0.38"/><rect x="23.08" y="10.08" width="0.84" height="0.84" rx="0.38"/><rect x="24.08" y="10.08" width="0.84" height="0.84" rx="0.38"/><rect x="28.08" y="10.08" width="0.84" height="0.84" rx="0.38"/><rect x="0.08" y="11.08" width="0.84" height="0.84" rx="0.38"/><rect x="2.08" y="11.08" width="0.84" height="0.84" rx="0.38"/><rect x="3.08" y="11.08" width="0.84" height="0.84" rx="0.38"/><rect x="19.08" y="11.08" width="0.84" height="0.84" rx="0.38"/><rect x="20.08" y="11.08" width="0.84" height="0.84" rx="0.38"/><rect x="21.08" y="11.08" width="0.84" height="0.84" rx="0.38"/><rect x="23.08" y="11.08" width="0.84" height="0.84" rx="0.38"/><rect x="25.08" y="11.08" width="0.84" height="0.84" rx="0.38"/><rect x="27.08" y="11.08" width="0.84" height="0.84" rx="0.38"/><rect x="28.08" y="11.08" width="0.84" height="0.84" rx="0.38"/><rect x="0.08" y="12.08" width="0.84" height="0.84" rx="0.38"/><rect x="1.08" y="12.08" width="0.84" height="0.84" rx="0.38"/><rect x="2.08" y="12.08" width="0.84" height="0.84" rx="0.38"/><rect x="4.08" y="12.08" width="0.84" height="0.84" rx="0.38"/><rect x="5.08" y="12.08" width="0.84" height="0.84" rx="0.38"/><rect x="6.08" y="12.08" width="0.84" height="0.84" rx="0.38"/><rect x="7.08" y="12.08" width="0.84" height="0.84" rx="0.38"/><rect x="8.08" y="12.08" width="0.84" height="0.84" rx="0.38"/><rect x="20.08" y="12.08" width="0.84" height="0.84" rx="0.38"/><rect x="23.08" y="12.08" width="0.84" height="0.84" rx="0.38"/><rect x="25.08" y="12.08" width="0.84" height="0.84" rx="0.38"/><rect x="28.08" y="12.08" width="0.84" height="0.84" rx="0.38"/><rect x="2.08" y="13.08" width="0.84" height="0.84" rx="0.38"/><rect x="4.08" y="13.08" width="0.84" height="0.84" rx="0.38"/><rect x="22.08" y="13.08" width="0.84" height="0.84" rx="0.38"/><rect x="24.08" y="13.08" width="0.84" height="0.84" rx="0.38"/><rect x="26.08" y="13.08" width="0.84" height="0.84" rx="0.38"/><rect x="28.08" y="13.08" width="0.84" height="0.84" rx="0.38"/><rect x="0.08" y="14.08" width="0.84" height="0.84" rx="0.38"/><rect x="1.08" y="14.08" width="0.84" height="0.84" rx="0.38"/><rect x="6.08" y="14.08" width="0.84" height="0.84" rx="0.38"/><rect x="7.08" y="14.08" width="0.84" height="0.84" rx="0.38"/><rect x="20.08" y="14.08" width="0.84" height="0.84" rx="0.38"/><rect x="21.08" y="14.08" width="0.84" height="0.84" rx="0.38"/><rect x="22.08" y="14.08" width="0.84" height="0.84" rx="0.38"/><rect x="24.08" y="14.08" width="0.84" height="0.84" rx="0.38"/><rect x="28.08" y="14.08" width="0.84" height="0.84" rx="0.38"/><rect x="2.08" y="15.08" width="0.84" height="0.84" rx="0.38"/><rect x="3.08" y="15.08" width="0.84" height="0.84" rx="0.38"/><rect x="5.08" y="15.08" width="0.84" height="0.84" rx="0.38"/><rect x="7.08" y="15.08" width="0.84" height="0.84" rx="0.38"/><rect x="8.08" y="15.08" width="0.84" height="0.84" rx="0.38"/><rect x="22.08" y="15.08" width="0.84" height="0.84" rx="0.38"/><rect x="23.08" y="15.08" width="0.84" height="0.84" rx="0.38"/><rect x="25.08" y="15.08" width="0.84" height="0.84" rx="0.38"/><rect x="0.08" y="16.08" width="0.84" height="0.84" rx="0.38"/><rect x="5.08" y="16.08" width="0.84" height="0.84" rx="0.38"/><rect x="6.08" y="16.08" width="0.84" height="0.84" rx="0.38"/><rect x="7.08" y="16.08" width="0.84" height="0.84" rx="0.38"/><rect x="8.08" y="16.08" width="0.84" height="0.84" rx="0.38"/><rect x="19.08" y="16.08" width="0.84" height="0.84" rx="0.38"/><rect x="20.08" y="16.08" width="0.84" height="0.84" rx="0.38"/><rect x="23.08" y="16.08" width="0.84" height="0.84" rx="0.38"/><rect x="0.08" y="17.08" width="0.84" height="0.84" rx="0.38"/><rect x="1.08" y="17.08" width="0.84" height="0.84" rx="0.38"/><rect x="2.08" y="17.08" width="0.84" height="0.84" rx="0.38"/><rect x="5.08" y="17.08" width="0.84" height="0.84" rx="0.38"/><rect x="7.08" y="17.08" width="0.84" height="0.84" rx="0.38"/><rect x="9.08" y="17.08" width="0.84" height="0.84" rx="0.38"/><rect x="22.08" y="17.08" width="0.84" height="0.84" rx="0.38"/><rect x="23.08" y="17.08" width="0.84" height="0.84" rx="0.38"/><rect x="24.08" y="17.08" width="0.84" height="0.84" rx="0.38"/><rect x="28.08" y="17.08" width="0.84" height="0.84" rx="0.38"/><rect x="3.08" y="18.08" width="0.84" height="0.84" rx="0.38"/><rect x="6.08" y="18.08" width="0.84" height="0.84" rx="0.38"/><rect x="7.08" y="18.08" width="0.84" height="0.84" rx="0.38"/><rect x="8.08" y="18.08" width="0.84" height="0.84" rx="0.38"/><rect x="20.08" y="18.08" width="0.84" height="0.84" rx="0.38"/><rect x="23.08" y="18.08" width="0.84" height="0.84" rx="0.38"/><rect x="25.08" y="18.08" width="0.84" height="0.84" rx="0.38"/><rect x="28.08" y="18.08" width="0.84" height="0.84" rx="0.38"/><rect x="2.08" y="19.08" width="0.84" height="0.84" rx="0.38"/><rect x="3.08" y="19.08" width="0.84" height="0.84" rx="0.38"/><rect x="5.08" y="19.08" width="0.84" height="0.84" rx="0.38"/><rect x="7.08" y="19.08" width="0.84" height="0.84" rx="0.38"/><rect x="10.08" y="19.08" width="0.84" height="0.84" rx="0.38"/><rect x="13.08" y="19.08" width="0.84" height="0.84" rx="0.38"/><rect x="15.08" y="19.08" width="0.84" height="0.84" rx="0.38"/><rect x="19.08" y="19.08" width="0.84" height="0.84" rx="0.38"/><rect x="23.08" y="19.08" width="0.84" height="0.84" rx="0.38"/><rect x="24.08" y="19.08" width="0.84" height="0.84" rx="0.38"/><rect x="25.08" y="19.08" width="0.84" height="0.84" rx="0.38"/><rect x="0.08" y="20.08" width="0.84" height="0.84" rx="0.38"/><rect x="1.08" y="20.08" width="0.84" height="0.84" rx="0.38"/><rect x="2.08" y="20.08" width="0.84" height="0.84" rx="0.38"/><rect x="4.08" y="20.08" width="0.84" height="0.84" rx="0.38"/><rect x="5.08" y="20.08" width="0.84" height="0.84" rx="0.38"/><rect x="6.08" y="20.08" width="0.84" height="0.84" rx="0.38"/><rect x="7.08" y="20.08" width="0.84" height="0.84" rx="0.38"/><rect x="10.08" y="20.08" width="0.84" height="0.84" rx="0.38"/><rect x="14.08" y="20.08" width="0.84" height="0.84" rx="0.38"/><rect x="16.08" y="20.08" width="0.84" height="0.84" rx="0.38"/><rect x="19.08" y="20.08" width="0.84" height="0.84" rx="0.38"/><rect x="20.08" y="20.08" width="0.84" height="0.84" rx="0.38"/><rect x="21.08" y="20.08" width="0.84" height="0.84" rx="0.38"/><rect x="22.08" y="20.08" width="0.84" height="0.84" rx="0.38"/><rect x="23.08" y="20.08" width="0.84" height="0.84" rx="0.38"/><rect x="24.08" y="20.08" width="0.84" height="0.84" rx="0.38"/><rect x="25.08" y="20.08" width="0.84" height="0.84" rx="0.38"/><rect x="27.08" y="20.08" width="0.84" height="0.84" rx="0.38"/><rect x="8.08" y="21.08" width="0.84" height="0.84" rx="0.38"/><rect x="10.08" y="21.08" width="0.84" height="0.84" rx="0.38"/><rect x="11.08" y="21.08" width="0.84" height="0.84" rx="0.38"/><rect x="15.08" y="21.08" width="0.84" height="0.84" rx="0.38"/><rect x="16.08" y="21.08" width="0.84" height="0.84" rx="0.38"/><rect x="19.08" y="21.08" width="0.84" height="0.84" rx="0.38"/><rect x="20.08" y="21.08" width="0.84" height="0.84" rx="0.38"/><rect x="24.08" y="21.08" width="0.84" height="0.84" rx="0.38"/><rect x="26.08" y="21.08" width="0.84" height="0.84" rx="0.38"/><rect x="27.08" y="21.08" width="0.84" height="0.84" rx="0.38"/><rect x="28.08" y="21.08" width="0.84" height="0.84" rx="0.38"/><rect x="8.08" y="22.08" width="0.84" height="0.84" rx="0.38"/><rect x="9.08" y="22.08" width="0.84" height="0.84" rx="0.38"/><rect x="10.08" y="22.08" width="0.84" height="0.84" rx="0.38"/><rect x="12.08" y="22.08" width="0.84" height="0.84" rx="0.38"/><rect x="13.08" y="22.08" width="0.84" height="0.84" rx="0.38"/><rect x="15.08" y="22.08" width="0.84" height="0.84" rx="0.38"/><rect x="17.08" y="22.08" width="0.84" height="0.84" rx="0.38"/><rect x="19.08" y="22.08" width="0.84" height="0.84" rx="0.38"/><rect x="20.08" y="22.08" width="0.84" height="0.84" rx="0.38"/><rect x="22.08" y="22.08" width="0.84" height="0.84" rx="0.38"/><rect x="24.08" y="22.08" width="0.84" height="0.84" rx="0.38"/><rect x="28.08" y="22.08" width="0.84" height="0.84" rx="0.38"/><rect x="8.08" y="23.08" width="0.84" height="0.84" rx="0.38"/><rect x="11.08" y="23.08" width="0.84" height="0.84" rx="0.38"/><rect x="13.08" y="23.08" width="0.84" height="0.84" rx="0.38"/><rect x="14.08" y="23.08" width="0.84" height="0.84" rx="0.38"/><rect x="16.08" y="23.08" width="0.84" height="0.84" rx="0.38"/><rect x="18.08" y="23.08" width="0.84" height="0.84" rx="0.38"/><rect x="19.08" y="23.08" width="0.84" height="0.84" rx="0.38"/><rect x="20.08" y="23.08" width="0.84" height="0.84" rx="0.38"/><rect x="24.08" y="23.08" width="0.84" height="0.84" rx="0.38"/><rect x="25.08" y="23.08" width="0.84" height="0.84" rx="0.38"/><rect x="28.08" y="23.08" width="0.84" height="0.84" rx="0.38"/><rect x="8.08" y="24.08" width="0.84" height="0.84" rx="0.38"/><rect x="12.08" y="24.08" width="0.84" height="0.84" rx="0.38"/><rect x="13.08" y="24.08" width="0.84" height="0.84" rx="0.38"/><rect x="15.08" y="24.08" width="0.84" height="0.84" rx="0.38"/><rect x="16.08" y="24.08" width="0.84" height="0.84" rx="0.38"/><rect x="18.08" y="24.08" width="0.84" height="0.84" rx="0.38"/><rect x="19.08" y="24.08" width="0.84" height="0.84" rx="0.38"/><rect x="20.08" y="24.08" width="0.84" height="0.84" rx="0.38"/><rect x="21.08" y="24.08" width="0.84" height="0.84" rx="0.38"/><rect x="22.08" y="24.08" width="0.84" height="0.84" rx="0.38"/><rect x="23.08" y="24.08" width="0.84" height="0.84" rx="0.38"/><rect x="24.08" y="24.08" width="0.84" height="0.84" rx="0.38"/><rect x="10.08" y="25.08" width="0.84" height="0.84" rx="0.38"/><rect x="12.08" y="25.08" width="0.84" height="0.84" rx="0.38"/><rect x="13.08" y="25.08" width="0.84" height="0.84" rx="0.38"/><rect x="15.08" y="25.08" width="0.84" height="0.84" rx="0.38"/><rect x="16.08" y="25.08" width="0.84" height="0.84" rx="0.38"/><rect x="18.08" y="25.08" width="0.84" height="0.84" rx="0.38"/><rect x="23.08" y="25.08" width="0.84" height="0.84" rx="0.38"/><rect x="26.08" y="25.08" width="0.84" height="0.84" rx="0.38"/><rect x="27.08" y="25.08" width="0.84" height="0.84" rx="0.38"/><rect x="10.08" y="26.08" width="0.84" height="0.84" rx="0.38"/><rect x="12.08" y="26.08" width="0.84" height="0.84" rx="0.38"/><rect x="13.08" y="26.08" width="0.84" height="0.84" rx="0.38"/><rect x="15.08" y="26.08" width="0.84" height="0.84" rx="0.38"/><rect x="17.08" y="26.08" width="0.84" height="0.84" rx="0.38"/><rect x="18.08" y="26.08" width="0.84" height="0.84" rx="0.38"/><rect x="19.08" y="26.08" width="0.84" height="0.84" rx="0.38"/><rect x="20.08" y="26.08" width="0.84" height="0.84" rx="0.38"/><rect x="21.08" y="26.08" width="0.84" height="0.84" rx="0.38"/><rect x="25.08" y="26.08" width="0.84" height="0.84" rx="0.38"/><rect x="27.08" y="26.08" width="0.84" height="0.84" rx="0.38"/><rect x="28.08" y="26.08" width="0.84" height="0.84" rx="0.38"/><rect x="9.08" y="27.08" width="0.84" height="0.84" rx="0.38"/><rect x="11.08" y="27.08" width="0.84" height="0.84" rx="0.38"/><rect x="13.08" y="27.08" width="0.84" height="0.84" rx="0.38"/><rect x="16.08" y="27.08" width="0.84" height="0.84" rx="0.38"/><rect x="18.08" y="27.08" width="0.84" height="0.84" rx="0.38"/><rect x="20.08" y="27.08" width="0.84" height="0.84" rx="0.38"/><rect x="23.08" y="27.08" width="0.84" height="0.84" rx="0.38"/><rect x="25.08" y="27.08" width="0.84" height="0.84" rx="0.38"/><rect x="27.08" y="27.08" width="0.84" height="0.84" rx="0.38"/><rect x="28.08" y="27.08" width="0.84" height="0.84" rx="0.38"/><rect x="9.08" y="28.08" width="0.84" height="0.84" rx="0.38"/><rect x="11.08" y="28.08" width="0.84" height="0.84" rx="0.38"/><rect x="12.08" y="28.08" width="0.84" height="0.84" rx="0.38"/><rect x="13.08" y="28.08" width="0.84" height="0.84" rx="0.38"/><rect x="16.08" y="28.08" width="0.84" height="0.84" rx="0.38"/><rect x="17.08" y="28.08" width="0.84" height="0.84" rx="0.38"/><rect x="20.08" y="28.08" width="0.84" height="0.84" rx="0.38"/><rect x="22.08" y="28.08" width="0.84" height="0.84" rx="0.38"/><rect x="24.08" y="28.08" width="0.84" height="0.84" rx="0.38"/><rect x="25.08" y="28.08" width="0.84" height="0.84" rx="0.38"/><rect x="27.08" y="28.08" width="0.84" height="0.84" rx="0.38"/><path fill-rule="evenodd" d="M0.5 0h6a.5 .5 0 0 1 .5 .5v6a.5 .5 0 0 1-.5 .5h-6a.5 .5 0 0 1-.5-.5v-6a.5 .5 0 0 1 .5-.5zM1 1v5h5v-5z"></path><rect x="2" y="2" width="3" height="3" rx="0.3"/><path fill-rule="evenodd" d="M22.5 0h6a.5 .5 0 0 1 .5 .5v6a.5 .5 0 0 1-.5 .5h-6a.5 .5 0 0 1-.5-.5v-6a.5 .5 0 0 1 .5-.5zM23 1v5h5v-5z"></path><rect x="24" y="2" width="3" height="3" rx="0.3"/><path fill-rule="evenodd" d="M0.5 22h6a.5 .5 0 0 1 .5 .5v6a.5 .5 0 0 1-.5 .5h-6a.5 .5 0 0 1-.5-.5v-6a.5 .5 0 0 1 .5-.5zM1 23v5h5v-5z"></path><rect x="2" y="24" width="3" height="3" rx="0.3"/></g></svg>`;
const QR_IMG = `data:image/svg+xml,${encodeURIComponent(QR_SVG)}`;

const FONT_CSS = `.bc-root { font-family: "Gang of Three", "Inter", "Figtree", ui-sans-serif, system-ui, -apple-system, sans-serif; }
.bc-sans { font-family: "Gang of Three", "Figtree", "Inter", ui-sans-serif, system-ui, sans-serif; }
.bc-mono { font-family: "Gang of Three", "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace; }`;

/* ---------- Effects ---------- */
export type CardEffect =
  | "rainbow"
  | "stars"
  | "shards"
  | "cosmos"
  | "hearts"
  | "shapes"
  | "gold"
  | "silver"
  | "aurora";

export const CARD_EFFECTS: { id: CardEffect; label: string }[] = [
  { id: "shards", label: "Shards" },
  { id: "rainbow", label: "Rainbow" },
  { id: "stars", label: "Stars" },
  { id: "cosmos", label: "Cosmos" },
  { id: "hearts", label: "Hearts" },
  { id: "shapes", label: "Shapes" },
  { id: "gold", label: "Gold" },
  { id: "silver", label: "Silver" },
  { id: "aurora", label: "Aurora" },
];

const RAINBOW =
  "repeating-linear-gradient(110deg, hsl(0 100% 72%) 0%, hsl(45 100% 68%) 6%, hsl(110 90% 70%) 12%, hsl(185 100% 70%) 18%, hsl(250 100% 76%) 24%, hsl(310 100% 74%) 30%, hsl(360 100% 72%) 36%)";

const svg = (body: string, box = "0 0 100 100") =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='${box}'>${body}</svg>`)}")`;

const SHAPES = svg(
  "<path d='M8 2Q9 7 14 8Q9 9 8 14Q7 9 2 8Q7 7 8 2Z'/><path d='M24 19L29 24L24 29L19 24Z'/><circle cx='24' cy='8' r='1.6'/><circle cx='8' cy='24' r='1.6'/>",
  "0 0 32 32",
);

const HEART =
  "M12 21s-7.5-4.6-10-9.3C.3 8.4 2.2 4.5 6 4.5c2.1 0 3.5 1.1 6 3.4 2.5-2.3 3.9-3.4 6-3.4 3.8 0 5.7 3.9 4 7.2C19.5 16.4 12 21 12 21z";
const HEARTS = svg(
  `<path transform='translate(6 6) rotate(-14 20 20) scale(1.7)' d='${HEART}'/><path transform='translate(58 56) rotate(12 18 18) scale(1.5)' d='${HEART}'/>`,
);

const STAR = "M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6z";
const STARS = svg(
  [
    [4, 6, 1.3, -8],
    [56, 40, 0.9, 14],
    [26, 66, 0.65, 4],
    [80, 8, 0.55, -18],
  ]
    .map(([x, y, k, r]) => `<path transform='translate(${x} ${y}) rotate(${r} 12 12) scale(${k})' d='${STAR}'/>`)
    .join(""),
);

const mask = (image: string, size?: string, position?: string): CSSProperties => ({
  WebkitMaskImage: image,
  maskImage: image,
  WebkitMaskSize: size,
  maskSize: size,
  WebkitMaskPosition: position,
  maskPosition: position,
});

export const spot = mask(
  "radial-gradient(farthest-corner circle at var(--mx) var(--my), #000 0%, rgba(0,0,0,.4) 55%, transparent 100%)",
);

export const FOIL: Record<CardEffect, { k: number; spot: boolean; layer: CSSProperties }> = {
  rainbow: {
    k: 0.42,
    spot: true,
    layer: {
      backgroundImage: `${RAINBOW}, repeating-linear-gradient(-45deg, rgba(255,255,255,.07) 0 1px, transparent 1px 4px)`,
      backgroundSize: "300% 300%, auto",
      backgroundPosition: "var(--mx) var(--my), 0 0",
    },
  },
  stars: {
    k: 0.8,
    spot: true,
    layer: {
      backgroundImage: RAINBOW,
      backgroundSize: "220% 220%",
      backgroundPosition: "var(--mx) var(--my)",
      ...mask(
        STARS,
        "calc(26 * var(--mm)) calc(26 * var(--mm))",
        "calc(var(--px) * -4 * var(--mm)) calc(var(--py) * -4 * var(--mm))",
      ),
    },
  },
  shards: {
    k: 0.6,
    spot: true,
    layer: {
      backgroundImage:
        "linear-gradient(#5a5a5a, #5a5a5a)," +
        "repeating-linear-gradient(125deg, hsl(185 100% 80%) 0%, hsl(150 90% 80%) 5%, hsl(270 100% 85%) 10%, hsl(330 100% 85%) 15%, hsl(55 100% 82%) 20%, hsl(185 100% 80%) 25%)," +
        `url(${SHARDS_IMG})`,
      backgroundBlendMode: "screen, difference, normal",
      backgroundSize: "auto, 300% 300%, 100% 100%",
      backgroundPosition: "0 0, var(--mx) var(--my), 0 0",
    },
  },
  cosmos: {
    k: 0.85,
    spot: false,
    layer: {
      backgroundImage:
        "radial-gradient(circle, #fff 0 .7px, transparent 1.2px), radial-gradient(circle, #fff 0 .5px, transparent 1px), radial-gradient(circle, #fff 0 1px, transparent 1.6px)," +
        "radial-gradient(ellipse 45% 55% at calc(20% + var(--px) * 25%) calc(30% + var(--py) * 20%), hsl(275 90% 65% / .75), transparent 70%)," +
        "radial-gradient(ellipse 40% 50% at calc(80% - var(--px) * 30%) calc(70% - var(--py) * 25%), hsl(320 95% 66% / .65), transparent 70%)," +
        "radial-gradient(ellipse 35% 45% at calc(55% + var(--px) * 10%) calc(20% + var(--py) * 40%), hsl(180 90% 58% / .55), transparent 70%)," +
        "linear-gradient(hsl(245 60% 18% / .45), hsl(245 60% 18% / .45))",
      backgroundSize: "13px 17px, 7px 11px, 29px 23px, auto, auto, auto, auto",
      backgroundPosition: "0 0, 3px 5px, 9px 4px, 0 0, 0 0, 0 0, 0 0",
    },
  },
  hearts: {
    k: 0.75,
    spot: true,
    layer: {
      backgroundImage:
        "linear-gradient(120deg, hsl(335 100% 74%), hsl(290 100% 78%), hsl(200 100% 76%), hsl(350 100% 74%), hsl(45 100% 74%))",
      backgroundSize: "250% 250%",
      backgroundPosition: "var(--mx) var(--my)",
      ...mask(
        HEARTS,
        "calc(22 * var(--mm)) calc(22 * var(--mm))",
        "calc(var(--px) * -4 * var(--mm)) calc(var(--py) * -4 * var(--mm))",
      ),
    },
  },
  shapes: {
    k: 0.8,
    spot: true,
    layer: {
      backgroundImage: RAINBOW,
      backgroundSize: "200% 200%",
      backgroundPosition: "calc(var(--px) * 300%) var(--my)",
      ...mask(SHAPES, "32px 32px", "calc(var(--px) * -16px) calc(var(--py) * -16px)"),
    },
  },
  gold: {
    k: 0.6,
    spot: false,
    layer: {
      backgroundImage:
        "linear-gradient(115deg, transparent 30%, rgba(255,214,120,.45) 41%, rgba(255,248,225,.95) 48%, rgba(255,232,160,.85) 51%, rgba(196,140,40,.5) 58%, transparent 70%), linear-gradient(rgba(214,168,72,.14), rgba(214,168,72,.14))",
      backgroundSize: "250% 250%, auto",
      backgroundPosition: "var(--mx) var(--my), 0 0",
    },
  },
  silver: {
    k: 0.65,
    spot: false,
    layer: {
      backgroundImage:
        "linear-gradient(115deg, transparent 30%, rgba(214,222,236,.5) 41%, rgba(255,255,255,.98) 48%, rgba(236,242,250,.9) 51%, rgba(140,152,170,.45) 58%, transparent 70%)," +
        "repeating-linear-gradient(0deg, rgba(255,255,255,.18) 0 1px, rgba(120,130,150,.08) 1px 2px, transparent 2px 3px)," +
        "linear-gradient(rgba(186,198,216,.22), rgba(186,198,216,.22))",
      backgroundSize: "250% 250%, auto, auto",
      backgroundPosition: "var(--mx) var(--my), 0 0, 0 0",
    },
  },
  aurora: {
    k: 0.6,
    spot: false,
    layer: {
      backgroundImage:
        "linear-gradient(165deg, transparent 18%, rgba(70,255,180,.75) 32%, transparent 44%, rgba(80,200,255,.6) 56%, transparent 68%, rgba(170,110,255,.75) 80%, transparent 92%)," +
        "linear-gradient(195deg, transparent 25%, rgba(140,90,255,.5) 40%, transparent 52%, rgba(60,240,200,.55) 66%, transparent 80%)",
      backgroundSize: "100% 260%, 100% 220%",
      backgroundPosition: "0 calc(var(--py) * 100%), 0 calc(100% - var(--px) * 100%)",
    },
  },
};

const MAX_TILT = 16;
const HOVER_SCALE = 1.03;
const HOLO_REST = 0.12;

const DEFAULT_CARD_W = "min(480px, calc(100vw - 32px))";
const mm = (n: number) => `calc(${n} * var(--mm))`;
const INK = "#171412";
const ACCENT = "#ff4829";
const MUTED = "#77716e";
const RADIUS = "rounded-[calc(3.5*var(--mm))]";

const glare: CSSProperties = {
  backgroundImage:
    "radial-gradient(farthest-corner circle at var(--mx) var(--my), rgba(255,255,255,.28) 0%, rgba(255,255,255,.06) 30%, transparent 60%)",
  opacity: "calc(var(--holo) * var(--fx))",
};

function Face({
  back,
  effect,
  opacity,
  className,
  children,
}: {
  back?: boolean;
  effect: CardEffect;
  opacity: MotionValue<number>;
  className?: string;
  children: ReactNode;
}) {
  return (
    <motion.span
      className={cn(
        "absolute inset-0 block overflow-hidden border border-[#171412]/12 bg-[#fbf9f5] text-left [backface-visibility:hidden] [-webkit-backface-visibility:hidden]",
        "shadow-[0_24px_48px_-20px_rgba(23,20,18,0.32),0_4px_14px_rgba(23,20,18,0.12)]",
        RADIUS,
        className,
      )}
      style={
        {
          transform: back ? "rotateY(180deg)" : "translateZ(0)",
          opacity,
        } as never
      }
    >
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ opacity: `calc(var(--holo) * var(--fx) * ${FOIL[effect].k})`, ...(FOIL[effect].spot && spot) }}
      >
        <span className="absolute inset-0" style={FOIL[effect].layer} />
      </span>
      <span aria-hidden className="pointer-events-none absolute inset-0" style={glare} />
    </motion.span>
  );
}

function Front() {
  return (
    <span className="flex h-full w-full flex-col">
      <span
        className="relative block flex-1 overflow-hidden text-[#f6f4f0]"
        style={{
          backgroundColor: "#171412",
          backgroundImage:
            "radial-gradient(75% 85% at 88% 18%, rgba(255,72,41,0.34), transparent 62%), radial-gradient(60% 70% at 15% 90%, rgba(255,72,41,0.16), transparent 65%), radial-gradient(rgba(246,244,240,0.08) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 100% 100%, 10px 10px",
        }}
      >
        <span
          className="absolute inset-0 flex flex-col"
          style={{ padding: `${mm(4.5)} ${mm(6)} ${mm(5)}` }}
        >
          <span className="flex items-center justify-between">
            <span
              className="bc-mono font-medium uppercase tracking-[0.16em] text-[#f6f4f0]/80"
              style={{ fontSize: mm(2.15) }}
            >
              Roshan Gowda S
            </span>
            <span
              className="bc-mono inline-flex items-center rounded-full border border-[#ff4829]/45 bg-[#ff4829]/15 font-medium uppercase tracking-[0.12em] text-[#ff8a73]"
              style={{ gap: mm(1), padding: `${mm(0.55)} ${mm(1.8)}`, fontSize: mm(1.85) }}
            >
              <span className="rounded-full bg-[#ff4829]" style={{ width: mm(1.2), height: mm(1.2) }} />
              Open to SWE
            </span>
          </span>

          <span
            className="mt-auto flex items-end justify-between"
            style={{ gap: mm(3), paddingBottom: mm(1.2) }}
          >
            <span className="block min-w-0">
              <span
                className="block font-black uppercase leading-[0.9] tracking-[0.03em] text-[#fbf9f5]"
                style={{ fontSize: mm(9.2) }}
              >
                B.E. ISE
              </span>
              <span
                className="bc-sans block font-medium leading-[1.15] text-[#f6f4f0]/90"
                style={{ fontSize: mm(4.1), marginTop: mm(1) }}
              >
                Undergrad · 2027
              </span>
              <span
                className="bc-mono block font-medium tracking-[0.04em] text-[#ff4829]"
                style={{ fontSize: mm(2.05), marginTop: mm(1.5) }}
              >
                React · Next.js · Node.js · PostgreSQL
              </span>
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/roshan-photo.jpg"
              alt=""
              draggable={false}
              className="shrink-0 rounded-xl border border-[#f6f4f0]/15 object-cover shadow-[0_10px_24px_rgba(0,0,0,0.45)]"
              style={{ width: mm(15.5), height: mm(15.5) }}
            />
          </span>
        </span>
      </span>
      <span
        className="flex shrink-0 items-center justify-between border-t border-[#171412]/10 bg-[#fbf9f5]"
        style={{ height: mm(9.5), padding: `0 ${mm(6)}` }}
      >
        <span
          className="bc-mono flex items-center gap-[0.4em] font-medium uppercase tracking-[0.08em] text-[#171412]"
          style={{ fontSize: mm(2.05) }}
        >
          <MapPin aria-hidden className="h-[1.05em] w-[1.05em] text-[#ff4829]" strokeWidth={2.2} />
          <span>Bengaluru, IN</span>
          <span className="text-[#77716e]">· B.E. ISE &apos;27</span>
        </span>
        <span className="bc-mono font-semibold uppercase tracking-[0.08em]" style={{ fontSize: mm(2), color: ACCENT }}>
          Flip <span aria-hidden>↻</span>
        </span>
      </span>
    </span>
  );
}

function Back() {
  const row = "flex items-center";
  const icon = { width: mm(2.4), height: mm(2.4), color: ACCENT };
  return (
    <span className="block h-full w-full bg-[#fbf9f5]" style={{ color: INK }}>
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 block bg-[linear-gradient(90deg,#ff4829,#ff7a59,#ff4829)]"
        style={{ height: mm(1.6) }}
      />
      <span
        className="absolute inset-0 grid grid-cols-[1fr_auto] items-center"
        style={{ padding: `${mm(5)} ${mm(6)}`, gap: mm(4) }}
      >
        <span className="block min-w-0">
          <span className="block font-black uppercase tracking-[0.03em]" style={{ fontSize: mm(4.5) }}>
            Roshan Gowda S
          </span>
          <span
            className="bc-mono block uppercase tracking-[0.1em]"
            style={{ fontSize: mm(2), marginTop: mm(0.8), color: MUTED }}
          >
            B.E. ISE 2027 · NCET Bengaluru
          </span>
          <span
            className="bc-sans block font-semibold"
            style={{ fontSize: mm(2.25), marginTop: mm(1.3), color: ACCENT }}
          >
            10+ Web Apps · npm React UI Library
          </span>
          <span
            className="bc-sans grid font-medium"
            style={{ marginTop: mm(2.6), gap: mm(1.05), fontSize: mm(2.15) }}
          >
            <span className={row} style={{ gap: mm(1.3) }}>
              <Globe aria-hidden strokeWidth={1.8} style={icon} />
              github.com/roshangowdas
            </span>
            <span className={row} style={{ gap: mm(1.3) }}>
              <Mail aria-hidden strokeWidth={1.8} style={icon} />
              0243roshan@gmail.com
            </span>
            <span className={row} style={{ gap: mm(1.3) }}>
              <Phone aria-hidden strokeWidth={1.8} style={icon} />
              +91 6366309511
            </span>
          </span>
        </span>
        <span
          className="relative block border border-[#171412]/10 bg-[#f6f4f0]"
          style={{ width: mm(26.5), padding: mm(1.2), borderRadius: mm(3.5) }}
        >
          <span className="relative block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={QR_IMG} alt="QR code to GitHub profile" draggable={false} className="block h-auto w-full" />
            <span
              className="absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center overflow-hidden rounded-[30%] bg-white"
              style={{ width: mm(7), height: mm(7), boxShadow: `0 0 0 ${mm(0.6)} #f6f4f0` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/roshan-photo.jpg" alt="" draggable={false} className="h-full w-full object-cover" />
            </span>
          </span>
          <span
            className="bc-mono block text-center font-semibold uppercase tracking-[0.08em]"
            style={{ marginTop: mm(1.2), fontSize: mm(1.7), color: MUTED }}
          >
            GitHub · Flip ↻
          </span>
        </span>
      </span>
    </span>
  );
}

export function BusinessCard({
  effect = "shards",
  intensity = 0.25,
  idleGlow = HOLO_REST,
  defaultFlipped = false,
  width = DEFAULT_CARD_W,
  className,
}: {
  /** Foil effect that lights up under the pointer. Default "shards". */
  effect?: CardEffect;
  /** Effect strength while hovered or touched, 0..1 (scales foil and glare). Default 0.25. */
  intensity?: number;
  /** Foil level when nobody is hovering, 0..1. Default 0.12. */
  idleGlow?: number;
  /** Start with the back (contact details and QR) facing up. Default false. */
  defaultFlipped?: boolean;
  /** Card width CSS expression. */
  width?: string;
  /** Extra classes for the outer wrapper, e.g. for layout. */
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const [flipped, setFlipped] = useState(defaultFlipped);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 180, damping: 18, mass: 0.6 };
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);
  const holo = useSpring(idleGlow, { stiffness: 120, damping: 20 });
  const scale = useSpring(1, spring);

  const rotateY = useTransform(sx, [0, 1], [-MAX_TILT, MAX_TILT]);
  const rotateX = useTransform(sy, [0, 1], [MAX_TILT, -MAX_TILT]);
  const mx = useTransform(sx, (v) => `${v * 100}%`);
  const my = useTransform(sy, (v) => `${v * 100}%`);

  const flip = useSpring(defaultFlipped ? 180 : 0, { stiffness: 140, damping: 18 });
  const frontOpacity = useTransform(flip, (a): number => (a < 90 ? 1 : 0));
  const backOpacity = useTransform(flip, (a): number => (a < 90 ? 0 : 1));
  const toggle = () => {
    const next = flip.get() < 90 ? 180 : 0;
    if (reduceMotion) flip.jump(next);
    else flip.set(next);
    setFlipped(next === 180);
  };

  const track = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)));
    py.set(Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)));
    holo.set(1);
    scale.set(HOVER_SCALE);
  };
  const reset = () => {
    px.set(0.5);
    py.set(0.5);
    holo.set(idleGlow);
    scale.set(1);
  };

  return (
    <>
      <style>{FONT_CSS}</style>
      <div
        className={cn("bc-root aspect-[91/55]", className)}
        style={
          { width, containerType: "inline-size", "--mm": "calc(100cqw / 91)", perspective: 1200 } as CSSProperties
        }
        onPointerDown={track}
        onPointerMove={track}
        onPointerLeave={reset}
        onPointerCancel={reset}
      >
        <motion.button
          type="button"
          aria-label={
            flipped
              ? "Roshan Gowda S's business card, back: 0243roshan@gmail.com, github.com/roshangowdas. Flip to front."
              : "Roshan Gowda S, B.E. Information Science & Engineering undergraduate based in Bengaluru. Flip card."
          }
          onClick={toggle}
          className={cn(
            "relative block h-full w-full cursor-pointer touch-none select-none outline-none [-webkit-tap-highlight-color:transparent]",
            "focus-visible:ring-2 focus-visible:ring-[#ff4829] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f6f4f0]",
            RADIUS,
          )}
          style={
            {
              rotateX: reduceMotion ? 0 : rotateX,
              rotateY: reduceMotion ? 0 : rotateY,
              scale: reduceMotion ? 1 : scale,
              transformStyle: "preserve-3d",
              "--px": sx,
              "--py": sy,
              "--mx": mx,
              "--my": my,
              "--holo": holo,
              "--fx": Math.sqrt(Math.min(1, Math.max(0, intensity))),
            } as never
          }
        >
          <motion.span
            className="absolute inset-0 block [transform-style:preserve-3d]"
            style={{ rotateY: flip }}
          >
            <Face effect={effect} opacity={frontOpacity}>
              <Front />
            </Face>
            <Face back effect={effect} opacity={backOpacity}>
              <Back />
            </Face>
          </motion.span>
        </motion.button>
      </div>
    </>
  );
}

export default BusinessCard;
