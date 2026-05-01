import { useCallback, useEffect, useState } from 'react';
import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

export default function Landing() {
  const navigate = useNavigate();
  const [addTask, setAddTask] = useState(false);
  const [editTask, setEditTask] = useState(false);
  const [adaTask, setAdaTask] = useState(true);
  const [adaSignOut, setAdaSignOut] = useState(false);
  const [formSearch, setFormSearch] = useState("");
  const [tasks, setTasks] = useState([])
  const [openCardId, setOpenCardId] = useState(null);
  const [user, setUser] = useState({
    username: ""
  });
  const menuRefs = useRef({});

  const [formData, setFormData] = useState({
    title: null,
    description: null,
    deadline: {
      tahun: null,
      bulan: null,
      hari: null
    }
  });

  const [formEditedData, setFormEditedData] = useState({
    task_id: null,
    title: null,
    description: null,
    deadline: {
      tahun: null,
      bulan: null,
      hari: null
    }
  })

  const [kosong, setKosong] = useState({
    title: false,
    description: false,
    deadline: {
      tahun: false,
      bulan: false,
      hari: false
    }
  });

  const ambilData = useCallback(
    async (search = '') => {
      const response = await fetch("https://to-do-list-dimar-backend.vercel.app/tasks?search=" + search, {
        method: "GET",
        credentials: "include",
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
          "Content-Type": "application/json",
        }
      });

      if (response.status === 401) {
        alert("no session");
        navigate("/login");
        return;
      }

      const res = await response.json();

      if (res.success) {
        setTasks(res.data);
        setUser(res.user);
        setAdaTask(res.data.length > 0 || search.trim().length === 0);
      } else {
        alert(res.message);
      }

      return res.ada;
    }, [navigate]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        openCardId !== null &&
        menuRefs.current[openCardId] &&
        !menuRefs.current[openCardId].contains(event.target)
      ) {
        setOpenCardId(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openCardId]);

  useEffect(() => {
    ambilData();
  }, [ambilData])

  /* 
    jan = 31, feb = 28, mar = 31, apr = 30, mei = 31, jun = 30, jul = 31, agus = 31, sept = 30, okt = 31, nov = 30, dec = 31
  */
  const tglMaks = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  const handleSubmit = async (e) => {
    e.preventDefault();
    const iTitle = (formData.title == null || formData.title.trim().length === 0), iDescription = (formData.description == null || formData.description.trim().length === 0), iTahun = formData.deadline.tahun === null,
      iBulan = formData.deadline.bulan === null, iHari = formData.deadline.hari === null;

    let kosongd = {
      title: iTitle,
      description: iDescription,
      deadline: {
        tahun: iTahun,
        bulan: iBulan,
        hari: iHari
      }
    }

    setKosong(kosongd);

    if (!iTitle && !iDescription && !iTahun && !iBulan && !iHari) {
      const response = await fetch('https://to-do-list-dimar-backend.vercel.app/tasks', {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          deadline: formData.deadline,
        }),
        credentials: "include"
      })

      if (response.status === 401) {
        navigate("/login");
        return;
      }

      const data = await response.json();
      if (data.success) {
        await ambilData();
        setAddTask(false);
      } else {
        alert(data.message);
      }
    }
  }

  const handleSubmitEdit = async (e) => {
    e.preventDefault();
    const iTitle = (formEditedData.title == null || formEditedData.title.trim().length === 0), iDescription = (formEditedData.description == null || formEditedData.description.trim().length === 0), iTahun = formEditedData.deadline.tahun === null,
      iBulan = formEditedData.deadline.bulan === null, iHari = formEditedData.deadline.hari === null;

    let kosongd = {
      title: iTitle,
      description: iDescription,
      deadline: {
        tahun: iTahun,
        bulan: iBulan,
        hari: iHari
      }
    }

    setKosong(kosongd);

    if (!iTitle && !iDescription && !iTahun && !iBulan && !iHari) {
      const response = await fetch(`https://to-do-list-dimar-backend.vercel.app/tasks/${formEditedData.task_id}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: formEditedData.title,
          description: formEditedData.description,
          deadline: formEditedData.deadline,
        }),
        credentials: "include"
      })

      if (response.status === 401) {
        navigate("/login");
        return;
      }

      const data = await response.json();
      if (data.success) {
        await ambilData();
        setEditTask(false);
      } else {
        alert(data.message);
      }
    }
  }

  const handleChangeText = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setKosong((prev) => ({ ...prev, [name]: value == null }));
  }

  const handleChangeEditedText = (e) => {
    const { name, value } = e.target;
    setFormEditedData((prev) => ({ ...prev, [name]: value }));
    setKosong((prev) => ({ ...prev, [name]: value == null }));
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "bulan" && formData.deadline.hari > tglMaks[value - 1]) {
      setFormData((prev) => ({
        ...prev,
        deadline: {
          ...prev.deadline,
          hari: tglMaks[value - 1],
        },
      }));
    }

    setFormData((prev) => ({
      ...prev,
      deadline: {
        ...prev.deadline,
        [name]: Number(value),
      },
    }));
  };

  const handleChangeEdited = (e) => {
    const { name, value } = e.target;
    if (name === "bulan" && formEditedData.deadline.hari > tglMaks[value - 1]) {
      setFormEditedData((prev) => ({
        ...prev,
        deadline: {
          ...prev.deadline,
          hari: tglMaks[value - 1],
        },
      }));
    }

    setFormEditedData((prev) => ({
      ...prev,
      deadline: {
        ...prev.deadline,
        [name]: Number(value),
      },
    }));
  };

  const handleChangeSearch = (e) => {
    const value = e.target.value;
    setFormSearch(value);
  }

  const handleDone = async (task_id) => {
    const response = await fetch(`https://to-do-list-dimar-backend.vercel.app/tasks/${task_id}/done`, {
      method: "PUT",
      credentials: "include",
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
        "Content-Type": "application/json",
      },
    })

    if (response.status === 401) {
      navigate("/login");
      return;
    }

    const res = await response.json();
    if (res.success) {
      await ambilData(formSearch);
    } else {
      alert(res.message);
    }
  }

  const handleSubmitSearch = async (e, search) => {
    e.preventDefault();
    const resp = await ambilData(search);
    setAdaTask(resp);
  }

  const handleEdit = (index) => {
    const dataEdit = {
      task_id: tasks[index].task_id,
      title: tasks[index].title,
      description: tasks[index].description,
      deadline: {
        tahun: tasks[index].tahun,
        bulan: tasks[index].bulan,
        hari: tasks[index].hari
      }
    }

    setFormEditedData(dataEdit);
    setEditTask(true);
  }

  const handleDelete = async (task_id) => {
    const response = await fetch(`https://to-do-list-dimar-backend.vercel.app/tasks/${task_id}`, {
      method: "DELETE",
      credentials: "include",
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
        "Content-Type": "application/json",
      },
    })

    if (response.status === 401) {
      navigate("/login");
      return;
    }

    const res = await response.json();
    if (res.success) {
      setOpenCardId(null);
      await ambilData(formSearch);
    } else {
      alert(res.message);
    }
  }

  const handleSignOut = async () => {
    const response = await fetch("https://to-do-list-dimar-backend.vercel.app/auth/logout", {
      method: "POST",
      credentials: "include",
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
        "Content-Type": "application/json",
      },
    });

    if (response.status === 401) {
      navigate("/login");
      return;
    }

    const res = await response.json();

    if (res.success) {
      navigate('/login');
    }
  }

  const clicked = () => {
    setAddTask(true);
  }

  const xClicked = () => {
    setAddTask(false);
    setEditTask(false);
  }

  return (
    <div className="parent">
      <header className="header">
        <img src="logo-list.png" alt="logo" className="logo-desk" style={{ width: '211.5px', height: '40.5px' }} />
        <img src="logo2.png" alt="logo" className="logo-mob" style={{ width: '51.4px', height: '45px' }} />
        <div className="kanan">
          <form className="form-search" onSubmit={(e) => { handleSubmitSearch(e, formSearch) }}>
            <input type="text" className="input-text search-task" value={formSearch} onChange={handleChangeSearch} name="search" placeholder='Search task' />
            <button type="submit" className="button-search">
              <img src="search-icon2.png" alt="search-icon" style={{ width: "20px", height: "20px" }}/>
            </button>
          </form>
          <button className="add-task" onClick={clicked}>
            <h3 className="add-task-desk">
              Add Task
            </h3>

            <h2 className="add-task-mob">
              +
            </h2>
          </button>
        </div>

        <div className="kanan-lagi-parent">
          <button className="kanan-lagi" onClick={() => { setAdaSignOut(prev => !prev) }}>
            <h3 className="logo-desk">
              Hi, {user.username}
            </h3>

            <img src="user.png" alt="user-icon" className="logo-mob" style={{ width: "18px", heigth: "18px" }} />
            {!adaSignOut && <img src="panah-bawah.png"  alt="panah-bawah-icon" className="logo-desk" style={{ width: "14px", height: "8px" }} />}
            {adaSignOut && <img src="panah-bawah.png"  alt="panah-bawah-icon" className="logo-desk" style={{ width: "14px", height: "8px", transform: "rotate(180deg)" }} />}
          </button>

          {adaSignOut && <button className="sign-out-button" onClick={handleSignOut}>
            <h3>
              Log out
            </h3>
          </button>}
        </div>
      </header>

      {addTask &&
        <div className="parent-add-task">
          <div className="kotak">
            <button onClick={xClicked} className="close-button">×</button>
            <h1 style={{ textAlign: "center" }}>
              Create Task
            </h1>

            <form className="parent-form" onSubmit={handleSubmit}>
              <div className="daerah-input">
                <h2>
                  Title
                </h2>

                {kosong.title && <h3 style={{ color: "red" }}>
                  Title can't be empty
                </h3>}

                <input type="text" className="input-text title-class" name="title" value={formData.title} onChange={handleChangeText} placeholder='Enter title' required />
              </div>

              <div className="daerah-input">
                <h2>
                  Description
                </h2>

                {kosong.description && <h3 style={{ color: "red" }}>
                  Description can't be empty
                </h3>}

                <input type="text" className="input-text description-class" name="description" value={formData.description} onChange={handleChangeText} placeholder='Enter description' required />
              </div>

              <div className="daerah-input">
                <h2>
                  Deadline
                </h2>

                {(kosong.deadline.tahun || kosong.deadline.bulan || kosong.deadline.hari) && <h3 style={{ color: "red" }}>
                  Deadline is incomplete
                </h3>}

                <div className="input-deadline">
                  <input type="number" className="input-text" style={{ height: "100%", width: '50px' }} name="tahun" onChange={handleChange} value={formData.deadline.tahun} placeholder='YYYY' min="0" max="9999" />
                  <h3>
                    -
                  </h3>
                  <input type="number" className="input-text" style={{ height: "100%", width: '40px' }} name="bulan" onChange={handleChange} value={formData.deadline.bulan} placeholder='MM' min="1" max="12" />
                  <h3>
                    -
                  </h3>
                  <input type="number" className="input-text" style={{ height: "100%", width: '40px' }} name="hari" onChange={handleChange} value={formData.deadline.hari} placeholder='DD' min="1" max={tglMaks[formData.deadline.bulan - 1] || 1} />
                </div>
              </div>

              <button type="submit" className="add-task-submit">
                <h2>
                  ADD TASK
                </h2>
              </button>
            </form>
          </div>
        </div>
      }

      {editTask &&
        <div className="parent-add-task">
          <div className="kotak">
            <button onClick={xClicked} className="close-button">×</button>
            <h1 style={{ textAlign: "center" }}>
              Edit Task
            </h1>

            <form className="parent-form" onSubmit={handleSubmitEdit}>
              <div className="daerah-input">
                <h2>
                  Title
                </h2>

                {kosong.title && <h3 style={{ color: "red" }}>
                  Title can't be empty
                </h3>}

                <input type="text" className="input-text title-class" name="title" value={formEditedData.title} onChange={handleChangeEditedText} placeholder='Enter title' required />
              </div>

              <div className="daerah-input">
                <h2>
                  Description
                </h2>

                {kosong.description && <h3 style={{ color: "red" }}>
                  Description can't be empty
                </h3>}

                <input type="text" className="input-text description-class" name="description" value={formEditedData.description} onChange={handleChangeEditedText} placeholder='Enter description' required />
              </div>

              <div className="daerah-input">
                <h2>
                  Deadline
                </h2>

                {(kosong.deadline.tahun || kosong.deadline.bulan || kosong.deadline.hari) && <h3 style={{ color: "red" }}>
                  Deadline is incomplete
                </h3>}

                <div className="input-deadline">
                  <input type="number" className="input-text" style={{ height: "100%", width: '50px' }} name="tahun" onChange={handleChangeEdited} value={formEditedData.deadline.tahun} placeholder='YYYY' min="0" max="9999" />
                  <h3>
                    -
                  </h3>
                  <input type="number" className="input-text" style={{ height: "100%", width: '40px' }} name="bulan" onChange={handleChangeEdited} value={formEditedData.deadline.bulan} placeholder='MM' min="1" max="12" />
                  <h3>
                    -
                  </h3>
                  <input type="number" className="input-text" style={{ height: "100%", width: '40px' }} name="hari" onChange={handleChangeEdited} value={formEditedData.deadline.hari} placeholder='DD' min="1" max={tglMaks[formEditedData.deadline.bulan - 1] || 1} />
                </div>
              </div>

              <button type="submit" className="add-task-submit">
                <h2>
                  EDIT TASK
                </h2>
              </button>
            </form>
          </div>
        </div>
      }

      <div className="tasks">
        {!adaTask &&
          <h2>
            No Tasks
          </h2>
        }

        {tasks.map((task, index) => (
          <div key={index} className="card-task">
            <div className="title">
              <h1>
                {task.title}
              </h1>

              <div ref={(el) => (menuRefs.current[index] = el)}>
                <button onClick={() => setOpenCardId(openCardId === index ? null : index)} style={{ width: "13px", height: "20px", border: 0, backgroundColor: 'transparent' }}>
                  <img src="three-dots.png"  alt="three-dots-icon" className="three-dots-muncul three-dots-size" />
                </button>

                {openCardId === index && (
                  <div className="dropdown-menu">
                    <button className="button-menu" onClick={() => handleEdit(index)}>
                      <h3>
                        Edit
                      </h3>
                    </button>
                    <button className="button-menu" onClick={() => handleDelete(task.task_id)}>
                      <h3>
                        Delete
                      </h3>
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="description">
              <p>
                {task.description}
              </p>
            </div>

            <div className="bawah">
              <div className="deadline">
                <h3 style={{ color: "var(--text-2)" }}>
                  DEADLINE
                </h3>

                <h2 style={{ marginTop: "10px" }}>
                  {task.deadline}
                </h2>
              </div>

              <button className="done" onClick={() => { handleDone(task.task_id) }}>
                <h3>
                  Done
                </h3>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
