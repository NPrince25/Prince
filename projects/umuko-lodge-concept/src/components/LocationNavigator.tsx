"use client";
import { useState } from "react";
const destination = "Umuko Lodge, RN3, Nyagihanga, Eastern Province, Rwanda";
export function LocationNavigator(){
 const [status,setStatus]=useState("");
 function navigate(origin?:string){
  const params=new URLSearchParams({api:"1",destination,travelmode:"driving"});
  if(origin)params.set("origin",origin);
  window.location.assign("https://www.google.com/maps/dir/?"+params.toString());
 }
 function start(){
  if(!navigator.geolocation){setStatus("Opening Google Maps directions…");navigate();return;}
  setStatus("Requesting your location…");
  navigator.geolocation.getCurrentPosition((position)=>{
   setStatus("Opening turn-by-turn directions in Google Maps…");
   navigate(position.coords.latitude+","+position.coords.longitude);
  },()=>{
   setStatus("Location access was unavailable. Google Maps will use your device location if available.");
   navigate();
  },{enableHighAccuracy:true,timeout:10000});
 }
 return <div className="navigator-actions"><button className="solid-link" onClick={start}>START JOURNEY FROM MY LOCATION ↗</button><a className="text-link" href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(destination)} target="_blank" rel="noreferrer">OPEN IN GOOGLE MAPS</a><p role="status" aria-live="polite">{status}</p></div>;
}
