import project1BukadoImage from '../assets/project1-bukado-image.PNG'
import project2SecurepassImage from '../assets/project2-securepass-image.PNG'
import project3YogaImage from '../assets/project3-yoga-image.PNG'
import project4StillframeImage from '../assets/project4-stillframe-image.PNG'

const projects = [
    {
        id: 1,
        title: "Bukado (BAE Engineering) Website",
        description: "Client project for Bukado Automobile Electrical (BAE Engineering), built with React.js, Tailwind CSS, and Vite. Features responsive design, interactive services, director profile, and contact information.",
        technologies: ["React", "Vite", "Tailwind CSS"],
        image: project1BukadoImage,
        link: "https://bukado-electrical.vercel.app/"
    },
    {
        id: 2,
        title: "SecurePass Password Generator",
        description: "A responsive password generator built with React, Vite, and Tailwind CSS. Passwords are generated in the browser with the Web Crypto API; the app does not send passwords to a server.",
        technologies: ["React", "Vite", "Tailwind CSS", "Web Crypto API"],
        image: project2SecurepassImage,
        link: "https://secure-pass-delta.vercel.app/"
    },
    {
        id: 3,
        title: "Yoga Accessories",
        description: "A responsive e-commerce website for yoga accessories built with React, Vite, and Tailwind CSS. Features product listings, shopping cart functionality, and a checkout process.",
        technologies: ["React", "Vite", "Tailwind CSS"],
        image: project3YogaImage,
        link: "https://yoga-accessories.vercel.app/"
    },
    {
        id: 4,
        title: "stillframe.imagegallery",
        description: "A responsive image gallery built with React, Vite, and Tailwind CSS. Features a grid layout, modal view for images, and a search functionality.",
        technologies: ["React", "Vite", "Tailwind CSS"],
        image: project4StillframeImage,
        link: "https://code-alpha-imagegallery-pi.vercel.app/"
    }
];

export default projects;