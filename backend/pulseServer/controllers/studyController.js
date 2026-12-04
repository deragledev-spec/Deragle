import {getCollection} from "../repository.js";

export const getpyqs = async (req,res) => {

    try{
        
        console.log("pyqs controller root hit");

        // Extracting required data
        const className = req.query.class;
        const subjectName = req.query.subject;
        const yearName = req.query.year;


        if (className && subjectName && yearName){

            // Process the request
            const coll = await getCollection("pyqs");

            const docs = await coll.find({
                class: className,
                subject: subjectName,
                year: yearName
            }).toArray();

            return res.status(200).json(docs);

        } else {
            if (className && subjectName){
                // Process the request without year
                const coll = await getCollection("pyqs");

                const docs = await coll.find({
                    class: className,
                    subject: subjectName
                }).toArray();

                return res.status(200).json(docs);
            } else {
                if (className && yearName){
                    // Process the request without subject
                    const coll = await getCollection("pyqs");
                    const docs = await coll.find({
                        class: className,
                        year: yearName
                    }).toArray();;
                    return res.status(200).json(docs);
                } else{
                    // Process the request without subject and year
                    const coll = await getCollection("pyqs");
                    const docs = await coll.find({
                        class: className
                    }).toArray();;
                    return res.status(200).json(docs);
                }
            }

        } 
        return res.status(400).json({
            error: "class, subject and year are required"
        });

    } catch (err) {

        console.error("Error in pyqs controller:", err);
        return res.status(500).json({
            error: "Internal server error"
        })

    }
}

// getting subject lists
export const getSublist = async (req,res)  => {
    const className = req.query.class;

    try{
        const coll = await getCollection("pyqs");
        const subjects = await coll.distinct("subject", { class: className });
        return res.status(200).json(subjects);
    } catch (err) {
        console.error("Error in subject list controller:", err);
        return res.status(500).json({
            error: "Internal server error"
        });
    }
}

//getting class lists
export const getClasslist = async (req,res)  => {
    try{
        const coll = await getCollection("pyqs");
        const classes = await coll.distinct("class");
        return res.status(200).json(classes);
    } catch (err) {
        console.error("Error in class list controller:", err);
        return res.status(500).json({
            error: "Internal server error"
        });
    }
}
