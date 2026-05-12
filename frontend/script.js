async function sendGuess() {

    const guess = document.getElementById("guessInput").value;

    const response = await fetch(
        "http://localhost:3000/guess",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                guess: Number(guess)
            })
        }
    );

    const data = await response.json();

    document.getElementById("result").innerHTML =
        data.message;
}