import { useNavigate } from "react-router-dom";

import "./AdminDashboard.css";

function AdminDashboard(){

const navigate=
useNavigate();

return(

<div className="admin-bg">

<div className="overlay">

<div className="dashboard-card">

<h1>

📚 Admin Dashboard

</h1>

<p>

Manage your Online Book Store

</p>

<div className="btn-area">

<button

className="add"

onClick={()=>
navigate("/admin/add")
}

>

➕ Add Book

</button>

<button

className="update"

onClick={()=>
navigate("/admin/update")
}

>

✏️ Update Book

</button>

<button

className="delete"

onClick={()=>
navigate("/admin/delete")
}

>

🗑 Delete Book

</button>

<button

className="books"

onClick={()=>
navigate("/admin/books")
}

>

📖 View Books

</button>

</div>

</div>

</div>

</div>

);

}

export default AdminDashboard;