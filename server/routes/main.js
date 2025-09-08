const express = require('express');
const router = express.Router();
const post = require('../models/post');
const users = require('../models/users');

// Routes
router.get('', async(req, res)=>{
try {
    const locals = {
        title: "FK blog",
        description: "creating blog with node"
    }

    let perPage = 6;
    let page = req.query.page || 1;

    const data = await post.aggregate([{ $sort: { createAt: -1 } }])
    .skip(perPage * page - perPage)
    .limit(perPage)
    .exec();

    const count = await post.countDocuments();
    const nextPage = parseInt(page) + 1;
    const hasNextPage = nextPage <= Math.ceil(count / perPage);

   



    
    res.render("index", {
        locals,
        data,
        current: page,
        nextPage: hasNextPage ? nextPage: null,
        currentRoute: '/'
    } );
} catch (error) {
    console.log(error);
}

    
});



// router.get('/content/:id', async(req, res)=>{
//   try {
//     let slug = req.params.id;
//     const Post = await post.findById({_id: slug});
//     const locals = {
//         title: Post.title,
//         description: Post.body,
//         currentRoute: `/content/${slug}`
//     }
//     res.render('content',{
//         Post,
//         locals,
//         currentRoute: '/content/' + slug
//     })
//   } catch (error) {
//     console.log(error);
//   }  
    
// });

router.get('/content/:id', async(req, res)=>{
    try {
        const Post = await post.findById(req.params.id);
        if(!Post){
            return res.status(404).send('Post not found');
        }
         res.render("content", {
        currentRoute: '/content',
        Post
    });
    } catch (error) {
        console.log(error);
        res.send('express is running')
    }
   
});




router.get('/about', (req, res)=>{
    res.render("about", {
        currentRoute: '/about'
    });
});

router.get('/contact', (req, res)=>{
    res.render("contact", {
        currentRoute: '/contact'
    });
});

// function insertPostData (){
//     post.insertMany([
//         {
//             title: "Building a blog post",
//             body: "this is a blog post"
//         },
//           {
//             title: "Build a real time app in node.js",
//             body: "Socket.io: learn how to use socket.io"
//         },
//           {
//             title: "discover how to use express.js",
//             body: "discover how to use express.js: a popular node.js for buldinng real life project"
//         },
//           {
//             title: "Basics of Node.js",
//             body: "Learn the basics of node.js, all you need to know"
//         },
//           {
//             title: "MongoDB connection",
//             body: "learn to use mongodb for your database connection"
//         },
//     ])
// }
// insertPostData();




module.exports = router;