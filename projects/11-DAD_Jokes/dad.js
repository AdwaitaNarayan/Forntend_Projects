const jokele = document.getElementById("joke");
const jokeBtn = document.getElementById("jokebtn");

jokeBtn.addEventListener("click", generateJoke);
generateJoke();

// function generateJoke() {
    
//     const   config = {
//                 headers: {
//                    Accept: "application/json"
//             }   
//         }
//         fetch("https://icanhazdadjoke.com", config).then((res) => res.json()).then((data) => {
//             jokele.innerHTML = data.joke;
//         }).catch((err) => {
//             console.log("Error: ", err);
//         }
//         );
//     } 

async function generateJoke() {
    
    const   config = {
                headers: {
                   Accept: "application/json"
            }   
        }
        const res = await fetch("https://icanhazdadjoke.com", config)
        const data = await res.json();

        jokele.innerHTML = data.joke;

        // console.log(data.joke);
    } 