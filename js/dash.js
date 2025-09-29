function save_details() {

    // localStorage.removeItem("collection");

    // Geting data From Input //
    var user_name = document.getElementById("user_name").value;
    let user_id = document.getElementById("user_id").value;
    let company_name = document.getElementById("company_name").value;
    let date = document.getElementById("date").value;
    let veg = document.getElementById("veg").value;
    let plastic = document.getElementById("plastic").value;
    let bottle = document.getElementById("bottle").value;
    let tyre = document.getElementById("tyre").value;
    let bags = document.getElementById("bags").value;
    let chapple = document.getElementById("chapple").value;
    let card_board = document.getElementById("card_board").value;
    let tree = document.getElementById("tree").value;
    let building_waste = document.getElementById("building_waste").value;
    let sand = document.getElementById("sand").value

    // Checking The Empty Fileds ??
    if (!user_name || !user_id || !company_name ||
        !date || !veg || !plastic || !bottle || !tyre ||
        !bags || !chapple || !card_board || !building_waste ||
        !tree || !sand) {
        alert("Fill All Details");
        return;
    }
    else {
        alert("Your Date Saved....");
       // Fileds Are Empty //
        document.getElementById("user_name").value="";
        document.getElementById("user_id").value="";
        document.getElementById("company_name").value="";
        document.getElementById("date").value="";
        document.getElementById("veg").value="";
        document.getElementById("plastic").value="";
        document.getElementById("bottle").value="";
        document.getElementById("tyre").value="";
        document.getElementById("bags").value="";
        document.getElementById("chapple").value="";
        document.getElementById("card_board").value="";
        document.getElementById("tree").value="";
        document.getElementById("building_waste").value="";
        document.getElementById("sand").value=""
    }

    let data_collection = {
        user_name, user_id, company_name, date, veg,
        plastic, bottle, tyre, bags, chapple, card_board, tree,
        building_waste, sand
    }
    
        let using_data = JSON.parse(localStorage.getItem("collection")) || [];
        using_data.push(data_collection);
        localStorage.setItem("collection", JSON.stringify(using_data));
        // Note:
        // The value of using_data is mulitile data stored if u want.
        //  Incase one date if u want stored u used key name of data_collection //
        

        window.location.href="data_base.html";
        
          
}


       

