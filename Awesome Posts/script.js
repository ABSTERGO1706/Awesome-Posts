
document.addEventListener("DOMContentLoaded",()=>{
    const URL="https://jsonplaceholder.typicode.com/posts";
    const postContainerEl=document.getElementById("post-container");
   async function Getposts(){
    try{
        const response= await fetch(URL);
        const post=await response.json();
        
        post.forEach(post => {
             const postEl=createPostElement(post);
             postContainerEl.appendChild(postEl);
        });
        
        function createPostElement(posts)
        {
            const postArticle=document.createElement("article");
            postArticle.className="postArticle";
            
            const postTitle=document.createElement("h2");
            postTitle.className="postTitle";
            postTitle.innerHTML=posts.title;
            
            const postcontent=document.createElement("p");
            postcontent.className="postContent";
            postcontent.innerHTML=posts.body;
            
            postArticle.appendChild(postTitle);
            postArticle.appendChild(postcontent);
            return postArticle;

        }
        

    }
    catch(error){
        console.log("Error Occurred!");
    }
    }
    Getposts();
});
