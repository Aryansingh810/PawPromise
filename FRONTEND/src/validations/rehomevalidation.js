import *  as  Yup from "yup";


const rehomeValidation = () =>{
    return(
        Yup.object({
      petName: Yup.string().required("Pet name is required"),
      petType: Yup.string().required("Pet type is required"),
      breed: Yup.string().required("Breed is required"),
      ageGroup: Yup.string().required("Age group is required"),
      gender: Yup.string().required("Gender is required"),
      vaccinated: Yup.boolean().required("Required"),
      neutered: Yup.boolean().required("Required"),
      spayed: Yup.boolean().required("Required"),
      shotsUpToDate: Yup.boolean().required("Required"),
      goodWithDogs: Yup.boolean().required("Required"),
      goodWithCats: Yup.boolean().required("Required"),
      goodWithKids: Yup.boolean().required("Required"),
      reasonForDonation: Yup.string().required("Reason is required"),
    })
    )
}

export default rehomeValidation;