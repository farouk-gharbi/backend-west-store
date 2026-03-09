const commande = require("../Models/commande");
const Panier = require("../Models/Panier");
const nodemailer = require('nodemailer');


exports.GetUserCommande = async(req, res)=>{
    try {
        const found = await commande.find({ owner: req.user._id }).populate("owner").populate("items.product");
        res.status(200).send({ msg: "commande(s) found", commandes: found });
    } catch (error) {
        res.status(500).send({ errors: [{ msg: "Could not get commande" }] });
    }
}


exports.DeleteCommande = async(req, res)=>{
    try {
        const {id} = req.params
        await commande.findByIdAndDelete(id)
        res.status(200).send({ msg: "commande deleted" })
    } catch (error) {
        res.status(500).send( {errors: [{msg : "Could not delete commande"}]})
    }
}
exports.AddCommande =async(req,res)=>{
     try {
        console.log(req.user)
        const found =  await Panier.findOne({owner : req.user._id})
        console.log(found)
            const newCommande = new commande({owner : req.user._id, items : found.items, totalPrice : found.totalPrice})
            await newCommande.save()
            await Panier.findByIdAndUpdate(found._id, { $set: { items: [] , totalPrice: 0} }, { new: true })
            
            res.status(200).send({msg : "commande added successfully", commande: newCommande})
        } catch (error) {
            res.status(500).send({errors:[{msg : "Server error"}]})
        }
}

exports.Getallcommande =  async(req, res)=>{
    try {
        const commandes = await commande.find().populate("owner").populate("items.product")

        res.status(200).send( {msg : "List of all commandes" , commandes})
    } catch (error) {
        res.status(500).send( {errors:[{msg : "Could not get commandes"}]})
    }
}

exports.AcceptCommande = async(req, res)=>{
    try {
        const { id } = req.params;

        // find the commande and ensure it exists
        let cmd = await commande.findById(id).populate("owner").populate("items.product");
        if (!cmd) {
            return res.status(404).send({ errors: [{ msg: "Commande not found" }] });
        }

        // update status before sending notification
        cmd.status = "Accepted";
        await cmd.save();

        // refresh populated fields in case status needed in email
        cmd = await commande.findById(id).populate("owner").populate("items.product");

        const transporter = nodemailer.createTransport({
            host: 'smtp.gmail.com',
            port: 587,
            secure: false,
            auth: {
                user: 'faroukelgharbi2700@gmail.com',
                pass: 'usvs aakn uacp rxsa',
            }
        });

        // Prepare email
        const mailOptions = {
            from: 'faroukelgharbi2700@gmail.com',
            to: cmd.owner.email,
            subject: 'Votre commande a été acceptée',
            html: `
                <h2>Confirmation de commande</h2>
                <p>Bonjour ${cmd.owner.name},</p>
                <p>Votre commande a été validée et acceptée.</p>
                <h3>Détails de votre commande:</h3>
                <ul>
                    ${cmd.items.map(item => `<li>${item.product.name} x ${item.quantity} (${item.price} DT)</li>`).join('')}
                </ul>
                <p><strong>Total: ${cmd.totalPrice} DT</strong></p>
                <p>Merci pour votre achat!</p>
            `
        };

        // Send email and return response
        transporter.sendMail(mailOptions, function(error, info){
            if (error) {
                console.log('Error sending email:', error);
                // Email failed, but commande was accepted — still return success
                return res.status(200).send({ msg: "Commande accepted but email failed to send" });
            } else {
                console.log('Email sent: ', info.response);
                return res.status(200).send({ msg: "Commande accepted and email sent successfully", commande: cmd });
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).send({ errors: [{ msg: "Could not accept commande" }] });
    }
}