"use client";
import { useState } from "react";
const destination = "Umuko Lodge, RN3, Nyagihanga, Eastern Province, Rwanda";
export function LocationNavigator(){
 const [status,setStatus]=useState("");
 function start(){
  if(!navigator.geolocation){window.open("https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(destination)+"&travelmode=driving","_blank","noopener,noreferrer");return;}
  setStatus("Requesting your location…");
  navigator.geolocation.getCurrentPosition((position)=>{
   const origin=position.coords.latitude+","+position.coords.longitude;
   setStatus("Opening turn-by-turn directions in Google Maps…");
   window.open("https://www.google.com/maps/dir/?api=1&origin="+encodeURIComponent(origin)+"&destination="+encodeURIComponent(destination)+"&travelmode=driving","_blank","noopener,noreferrer");
  },()=>{
   setStatus("Location access was unavailable. Opening directions with your location set by Google Maps.");
   window.open("https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(destination)+"&travelmode=driving","_blank","noopener,noreferrer");
  },{enableHighAccuracy:true,timeout:10000});
 }
 return <div className="navigator-actions"><button className="solid-link" onClick={start}>START JOURNEY FROM MY LOCATION ↗</button><a className="text-link" href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(destination)} target="_blank" rel="noreferrer">OPEN IN GOOGLE MAPS</a><p role="status" aria-live="polite">{status}</p></div>;
}
