import Contact from '../model/contact_model.js';

export const contactUs = async (req, res)=>{
    try {
        const {name, email, message} = req.body;
        const contact = new Contact({name, email, message});
        await contact.save();
        res.status(200).json({message:"Message Send Successfully"});

    } catch (error) {
        res.status(500).json({message:"Internal Server Error"});
    }
}