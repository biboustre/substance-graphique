
// import { useEffect, useRef } from "react";

// const useIntersectionObserver = (
//   callback: IntersectionObserverCallback,
//   options?: IntersectionObserverInit
// ) => {
//   const observerRef = useRef<IntersectionObserver | null>(null);

//   useEffect(() => {
//     observerRef.current?.disconnect(); // Déconnecter l'ancien observer

//     observerRef.current = new IntersectionObserver(callback, options);

//     return () => observerRef.current?.disconnect();
//   }, [callback, options]);

//   return observerRef.current;
// };

// export default useIntersectionObserver;


// import { useEffect, useRef } from "react";

// export default function useIntersectionObserver(
//   callback: IntersectionObserverCallback,
//   options: IntersectionObserverInit = { threshold: 0.2 }
// ) {
//   const ref = useRef<HTMLElement | null>(null); // Typage correct du ref

//   useEffect(() => {
//     const element = ref.current;
//     if (!element) return;

//     const observer = new IntersectionObserver(callback, options);
//     observer.observe(element);

//     return () => {
//       observer.unobserve(element);
//     };
//   }, [callback, options]);

//   return ref; // On retourne le ref pour l'attacher au composant
// }


