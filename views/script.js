
const newres = document.getElementById("btn").addEventListener("click",async () => {
    let title = document.getElementById('pdf_title').value
    let content =document.getElementById("text_content").value
    console.log("======title= ",title,"desc=== ",content)
    try {
        let res = await fetch('http://localhost:3000/generate_document', {
            method: "post",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title,
                content
            })
        })
        console.log("res", res)
        if (!res.ok) {
            
            throw new error("Failed to generate PDF")
        }
        const pdfblod = await res.blob()
        const downlode = window.URL.createObjectURL(pdfblod)
        const a = document.createElement("a")
        a.href = downlode;
        a.download = `${title}.pdf`;
        document.body.appendChild(a)
        a.click()
        a.remove()
        window.URL.revokeObjectURL(url)


    } catch (error) {
        console.log(error)
    }
})