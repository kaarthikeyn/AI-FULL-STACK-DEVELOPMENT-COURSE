import{ projects } from "./data.js";



const grid = document.querySelector("#Projects");




projects.forEach(project => {
    const card = document.createElement("article")
    card.className="ProjectGrid"

    const title = document.createElement("h3");
    title.textContent = project.title;
    card.appendChild(title);

    const description = document.createElement("p")
    description.textContent=project.description;
    card.appendChild(description);

    // if(project.link){
    // const link = document.createElement("a")
    // link.href=project.link;
    // link.textContent="View Project";
    // link.target="_Blank"
    // card.appendChild(link);
    // }

        grid.appendChild(card);
});