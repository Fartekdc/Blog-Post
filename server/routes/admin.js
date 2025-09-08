const express = require('express');
const router = express.Router();
const post = require('../models/post');
const users = require('../models/users');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const adminLayout = "../views/layouts/admin";
const jwtSecret = process.env.JWT_SECRET;

// Routes check login
const authMiddleware = (req, res, next) =>{
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({message: "unauthorize"})
    }

    try{
        const decoded = jwt.verify(token, jwtSecret);
        req.userId = decoded.userId;
        next();
    } catch(error){
        return res.status(401).json({message: "unauthorize"});

    }
}




// Routes admin login page
router.get('/admin', async(req, res)=>{
   

try {
     const locals = {
        title: "admin",
        description: "creating blog with node"
    }

    const data = await post.find();
    res.render("admin", {locals, layout: adminLayout} );
} catch (error) {
    console.log(error);
}

    
});




// Routes admin check login
router.post('/admin', async(req, res)=>{
try {
     const { username, password } = req.body;
     const user = await users.findOne({username});

     if(!user){
        return res.status(401).json({message: "invalid credentials"});
     }
     const isPasswordValid = await bcrypt.compare(password, user.password)
     if(!isPasswordValid){
        return res.status(401).json({message: "invalid credentials"});
     }

     const token = jwt.sign({userId: users._id}, jwtSecret);
     res.cookie('token', token, {httpOnly: true});
     res.redirect('/dashboard');
} catch (error) {
    console.log(error); 
}

    
});

// router dashboard
router.get('/dashboard', authMiddleware, async(req, res)=>{

    try {
         const locals = {
        title: "dashboard",
        description: "creating blog with node"
    }

        const data = await post.find();
        res.render('admin/dashboard', {
            locals,
            data,
            layout: adminLayout
        });
    } catch (error) {
        console.log(error)
    }
   
});


// router dashboard add-poat
router.get('/add-post', authMiddleware, async(req, res)=>{

    try {
         const locals = {
        title: "Add post",
        description: "creating blog with node"
    }

        const data = await post.find();
        res.render('admin/add-post', {
            locals,
            layout: adminLayout,
            data
        });
    } catch (error) {
        console.log(error)
    }
   
});


// router.post dashboard create new post
router.post('/add-post', authMiddleware, async(req, res)=>{

    try {
       console.log(req.body);
       try {
        const newPost = new post({
            title: req.body.title,
            body: req.body.body
        });
        await post.create(newPost);
         res.redirect('/dashboard');
       } catch (error) {
        console.log(error);
       }
        
    } catch (error) {
        console.log(error);
    }
   
});

// router dashboard check content
router.get('/post/:id', authMiddleware, async(req, res)=>{

    try {
         const locals = {
        title: "posts",
        description: "creating blog with node"
    }

      const Post = await post.findById(req.params.id);
       res.render('admin/post', {
        Post
       });
    } catch (error) {
        console.log(error)
    }
   
});


// router dashboard edit post
router.get('/edit-post/:id', authMiddleware, async(req, res)=>{

    try {
         const locals = {
        title: "Edit posts",
        description: "creating blog with node"
    }
         const data = await post.findOne({_id: req.params.id});
         res.render('admin/edit-post', {
            data,
            layout: adminLayout,
            locals
         })
    } catch (error) {
        console.log(error)
    }
   
});

// router dashboard edit post
router.put('/edit-post/:id', authMiddleware, async(req, res)=>{

    try {
         await post.findByIdAndUpdate(req.params.id,{
            title: req.body.title,
            body: req.body.body,
            UpdateAt: Date.now()
         });
         res.redirect(`/edit-post/${req.params.id}`);
    } catch (error) {
        console.log(error)
    }
   
});


// router dashboard edit post
router.delete('/delete-post/:id', authMiddleware, async(req, res)=>{
  try {
    await post.deleteOne({_id: req.params.id});
    res.redirect('/dashboard');
  } catch (error) {
    console.log(error);
  }
   
});


// router dashboard logout
router.get('/logout', (req, res)=>{
    res.clearCookie('token');
    res.redirect('/admin');
})



// Routes admin check login
// router.post('/admin', async(req, res)=>{
// try {
//      const { username, password } = req.body;
//      if(req.body.username === admin && req.body.password === password){
//         res.send('You are loggeg in')
//      } else{
//         res.send('wrong username or password');
//      }
     
// } catch (error) {
//     console.log(error);
// }

    
// });


// Routes admin sign up
router.post('/register', async(req, res)=>{
try {
     const { username, email, password } = req.body;
     const hashedPassword = await bcrypt.hash(password, 10);
     const verificationCode = Math.floor(100000 + Math.random() * 900000).toString(); // Generate a 6-digit verification code
     try {
        const user = await users.create({username, email, verificationCode, password: hashedPassword});
         res.status(201).json({message: "user created", user});
     } catch (error) {
        if(error.code === 11000){
            res.status(400).json({message: "user already in use"});
        }
        res.status(500).json({message: "internal server error"});
     }
     
} catch (error) {
    console.log(error);
}

    
});




module.exports = router;