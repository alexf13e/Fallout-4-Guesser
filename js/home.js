
//These ones seemed somewhat suitable as background images
const bgImages = [
    10, 14, 26, 31, 87, 93, 109, 150, 181, 186,
    206, 245, 306, 307, 332, 334, 380, 386, 463,
    507, 563, 569, 593, 603, 633, 634, 637, 660,
    676, 706, 728, 747, 750, 782
];

window.onload = () => {
    //pick a random background image
    let im = Math.floor(Math.random() * bgImages.length);
    let imNum = ("" + bgImages[im]).padStart(4, "0");
    document.getElementById("dvBackground").style.backgroundImage = "url('./assets/f4gimages/img_" + imNum + ".webp'";
};

function importData()
{
    let data = prompt("Please enter the data in the box. This will overwrite any existing data.");
    try
    {
        JSON.parse(data);
    }
    catch
    {
        alert("Data format is incorrect. Please only enter data which was exported from the game.")
    }

    localStorage.setItem("fallout4guesser", data);
}

function exportData()
{
    let ls = localStorage.getItem("fallout4guesser");
    navigator.clipboard.writeText(ls)
        .then(() => {
            alert("Data successfully copied to clipboard");
        },
        () => {
            alert("Failed to copy data to clipboard. Try copying manually from webpage");
            let p = document.createElement("p");
            p.innerHTML = ls;
            document.getElementById("dvInfo").appendChild(p);
        }
    );
}