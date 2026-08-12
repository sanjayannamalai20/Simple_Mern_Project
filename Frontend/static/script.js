const form = document.getElementById("contactForm")

form.addEventListener("submit",async(event)=>{
    event.preventDefault();
    const name = document.getElementById("name").value
    const email = document.getElementById("email").value
    const subject = document.getElementById("subject").value
    const message = document.getElementById("message").value

    const contactData = {
        name,email,subject,message
    }
    try
        {
            const response = await fetch("/api/contact",{
                method:"POST",
                headers:{"Content-Type":"application/json"},
                body:JSON.stringify(contactData)
            })

            const result = await response.json();
            alert(result.message)
            form.reset();
    }
    catch(error){
        console.log(error)
        alert("Something Went wrong")
    }
})
