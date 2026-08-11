// import React, { useEffect } from 'react';
// import {
//   motion,
//   useMotionValue,
//   useSpring,
//   useTransform
// } from 'framer-motion';

// const Cursor = () => {
//   const mouseX = useMotionValue(0);
//   const mouseY = useMotionValue(0);

//   const [isHovering, setIsHovering] = React.useState(false);

//   const cursorX = useSpring(mouseX, {
//     stiffness: 19500,
//     damping: 30,
//     mass: 0.01
//   });

//   const cursorY = useSpring(mouseY, {
//     stiffness: 500,
//     damping: 30,
//     mass: 0.2
//   });

//   useEffect(() => {
//     const updateMousePosition = (e) => {
//       mouseX.set(e.clientX - 5);
//       mouseY.set(e.clientY - 5);
//     };

//     const handleMouseOver = (e) => {
//       const target = e.target;

//       const interactive =
//         target.closest('button') ||
//         target.closest('a') ||
//         target.closest('.project-card');

//       setIsHovering(Boolean(interactive));
//     };

//     window.addEventListener('mousemove', updateMousePosition, {
//       passive: true
//     });

//     window.addEventListener('mouseover', handleMouseOver, {
//       passive: true
//     });

//     return () => {
//       window.removeEventListener('mousemove', updateMousePosition);
//       window.removeEventListener('mouseover', handleMouseOver);
//     };
//   }, [mouseX, mouseY]);

//   return (
//     <motion.div
//       className="
//         fixed
//         top-0
//         left-0
//         w-2.5
//         h-2.5
//         bg-[var(--color-primary)]
//         rounded-full
//         pointer-events-none
//         z-[9999]
//         mix-blend-screen
//       "
//       style={{
//         x: cursorX,
//         y: cursorY,
//         boxShadow: '0 0 10px rgba(0, 255, 156, 0.8)'
//       }}
//       animate={{
//         scale: isHovering ? 2 : 1,
//         opacity: isHovering ? 0.8 : 0.4
//       }}
//       transition={{
//         type: 'tween',
//         ease: 'backOut',
//         duration: 0.50
//       }}
//     />
//   );
// };

// export default Cursor;