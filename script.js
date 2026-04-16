/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */
function showSection(id)
{
    var sections = document.querySelectorAll(".section");

    sections.forEach(function(section)
    {
        section.style.display = "none";
    });

    document.getElementById(id).style.display = "block";
}

function openImage()
{
    document.getElementById("imagePopup").style.display = "block";
}

function closeImage()
{
    document.getElementById("imagePopup").style.display = "none";
}


