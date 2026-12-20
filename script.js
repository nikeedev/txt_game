let player = document.getElementById("player");

let keys = {};

window.addEventListener("keydown", e => {
    keys[e.key] = true;
})

window.addEventListener("keyup", e => {
    keys[e.key] = false;
})

const isKeyDown = (name) => {
    return keys[name];
}

let direction = "down";

const update = () => {
    player.innerText = `   O\n  /|\\ \n  / \\`;

    if (isKeyDown("ArrowDown")) {
        player.style.top = parseInt(getComputedStyle(player).top) + 4 + "px";
        player.innerText = `   O\n  \\|\\ \n  ) (`;

        direction = "down";
    }

    if (isKeyDown("ArrowUp")) {
        player.style.top = parseInt(getComputedStyle(player).top) - 4 + "px";
        player.innerText = `   O\n  /|/ \n  ) (`;
        
        direction = "up";
    }

    if (isKeyDown("ArrowRight")) {
        player.style.left = parseInt(getComputedStyle(player).left) + 4 + "px";
        player.innerText = `   O\n  /|-\n  / \\`; 

        direction = "right";
    }        

    if (isKeyDown("ArrowLeft")) {
        player.style.left = parseInt(getComputedStyle(player).left) - 4 + "px";
        player.innerText = `   O\n  -|\\\n  / \\`; 

        direction = "left";

    }

    if (isKeyDown(" ")) {
        player.style.top = parseInt(getComputedStyle(player).top) - 4 + "px";
        player.innerText = `   O\n  \\|/ \n  / \\`;
        player.style.top = parseInt(getComputedStyle(player).top) + 4 + "px";
    }

    if (isKeyDown("Shift")) {
        switch (direction) {
            case "right":
                player.innerText = `   ___O\n _/   \\_`;
                break;
            case "left":
                player.innerText = `  O___\n _/   \\_`;
                break;
            case "up":
                player.innerText = `O /\n |\n \\\\`;
                break;
            case "down":
                player.innerText = `\\\\ \n |\n/ O`;
                break;
 
        }
    }

    requestAnimationFrame(update);
}
requestAnimationFrame(update);
