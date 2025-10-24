const homeController = (req,res) => {
    const data = {
        name: "suraj",
        userId : 40,

    }
res.render('index',data);
}
//render method will allow us to render ejs content
export {homeController};