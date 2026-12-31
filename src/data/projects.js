import project1BukadoImage from '../assets/project1-bukado-image.PNG'
import project2SakflowImage from '../assets/project2-sakflow-image.PNG'
import project3SecurepassImage from '../assets/project3-securepass-image.PNG'
import project4StillframeImage from '../assets/project4-stillframe-image.PNG'


const projects = [
    {
        id: 1,
        title: "Bukado",
        description: "Client project for Bukado Automobile Electrical (BAE Engineering), built with React.js, Tailwind CSS, and Vite. Features responsive design, interactive services, director profile, and contact information.",
        technologies: ["React", "Vite", "Tailwind CSS"],
        image: project1BukadoImage,
        link: "https://bukado-electrical.vercel.app/"
    },
    {
       id: 2,
        title: "SakFlow",
        description: "SakFlow is a simple personal finance tool that helps you understand your spending, make a plan, and feel more confident about where your money is going.",
        technologies: ["React", "Vite", "Tailwind CSS", "Browser Local Storage"],
        image: project2SakflowImage,
        link: "https://sak-flow.vercel.app/"
    },
    {
         id: 3,
        title: "SecurePass",
        description: "A responsive password generator built with React, Vite, and Tailwind CSS. Passwords are generated in the browser with the Web Crypto API; the app does not send passwords to a server.",
        technologies: ["React", "Vite", "Tailwind CSS", "Web Crypto API"],
        image: project3SecurepassImage,
        link: "https://secure-pass-delta.vercel.app/"
    },
    {
        id: 4,
        title: "stillframe",
        description: "A responsive image gallery built with React, Vite, and Tailwind CSS. Features a grid layout, modal view for images, and a search functionality.",
        technologies: ["React", "Vite", "Tailwind CSS"],
        image: project4StillframeImage,
        link: "https://code-alpha-imagegallery-pi.vercel.app/"
    }
];

export default projects;