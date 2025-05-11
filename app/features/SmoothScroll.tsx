// "use client";

// import { useEffect } from "react";

// const SmoothScroll = () => {
//   useEffect(() => {
//     let scrollPosition = 0;
//     let targetScroll = 0;
//     let isScrolling = false;

//     const ease = 0.05; // Contrôle la vitesse de l'inertie

//     const updateScroll = () => {
//       scrollPosition += (targetScroll - scrollPosition) * ease;
//       window.scrollTo(0, scrollPosition);

//       if (Math.abs(targetScroll - scrollPosition) > 0.5) {
//         requestAnimationFrame(updateScroll);
//       } else {
//         isScrolling = false;
//       }
//     };

//     const onScroll = (event: WheelEvent) => {
//       targetScroll += event.deltaY;
//       if (!isScrolling) {
//         isScrolling = true;
//         requestAnimationFrame(updateScroll);
//       }
//     };

//     window.addEventListener("wheel", onScroll);

//     return () => {
//       window.removeEventListener("wheel", onScroll);
//     };
//   }, []);

//   return null;
// };

// export default SmoothScroll;







// "use client";

// import { useEffect } from "react";

// const SmoothScroll = () => {
//   useEffect(() => {
//     let scrollPosition = 0; // Position actuelle du défilement
//     let targetScroll = 0; // Position cible du défilement
//     let isScrolling = false;

//     const ease = 0.03; // Contrôle la vitesse de l'inertie

//     const updateScroll = () => {
//       scrollPosition += (targetScroll - scrollPosition) * ease;
//       document.documentElement.style.transform = `translateY(-${scrollPosition}px)`; // Déplace le contenu

//       if (Math.abs(targetScroll - scrollPosition) > 0.5) {
//         requestAnimationFrame(updateScroll);
//       } else {
//         isScrolling = false;
//       }
//     };

//     const onScroll = (event: WheelEvent) => {
//       targetScroll += event.deltaY; // Ajoute la valeur de défilement
//       targetScroll = Math.max(0, targetScroll); // Empêche de scroller au-dessus du début
//       targetScroll = Math.min(
//         targetScroll,
//         document.documentElement.scrollHeight - window.innerHeight
//       ); // Empêche de scroller en dessous de la fin

//       if (!isScrolling) {
//         isScrolling = true;
//         requestAnimationFrame(updateScroll);
//       }
//     };

//     window.addEventListener("wheel", onScroll);

//     return () => {
//       window.removeEventListener("wheel", onScroll);
//     };
//   }, []);

//   return null;
// };

// export default SmoothScroll;