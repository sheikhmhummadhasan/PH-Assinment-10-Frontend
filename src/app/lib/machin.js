import toast from "react-hot-toast";
import { getUserToken } from "./token";
export const instant = false;

export const authHeader = async () => {
  const token = await getUserToken();
  const header = token
    ? {
        authorization: `Bearer ${token}`,
      }
    : {};
  console.log(header);
  return header;
};
// update seat

export const seatUpdate = async (id, quantity) => {
  const prom = await fetch(
    `${process.env.NEXT_PUBLIC_SURVER_URI}/tickets_seatUpdate/${id}`,
    {
      method: "PATCH",
      headers: {
        "content-type": "application/json",
        ...(await authHeader()),
      },
      body: JSON.stringify({ quantity }),
    }
  );

  return await prom.json();
};

// get all tickets
export const getTickets = async () => {
  const prom = await fetch(`${process.env.NEXT_PUBLIC_SURVER_URI}/tickets`);
  const res = await prom.json();
  return res;
};
// get tickets by id
export const getTicketsById = async (id) => {
  const prom = await fetch(
    `${process.env.NEXT_PUBLIC_SURVER_URI}/tickets/${id}`,
    {
      headers: {
        ...(await authHeader()),
      },
    },
  );
  const res = await prom.json();
  return res;
};
// post ticktes by vandor
export const postTicket = async (data) =>{
  const prom = await fetch(
    `${process.env.NEXT_PUBLIC_SURVER_URI}/tickets`,
    {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...(await authHeader()),
      },
      body: JSON.stringify(data),
    },
  );
  const res = await prom.json();
  return res;
}
// avalabel tickets
export const avalabelTickets = async (id) => {
  const prom = await fetch(
    `${process.env.NEXT_PUBLIC_SURVER_URI}/tickets_avalibel/${id}`,
    {
      method: "PATCH",
      headers: {
        "content-type": "application/json",
        ...(await authHeader()),
      },
      body: JSON.stringify({ isAvalabel: true }),
    },
  );
  const res = await prom.json();
  return res;
}
// cancel tickets
export const cancelTickets = async (id) => {
  const prom = await fetch(
    `${process.env.NEXT_PUBLIC_SURVER_URI}/tickets/${id}`,
    {
      method: "PATCH",
      headers: {
        "content-type": "application/json",
        ...(await authHeader()),
      },
      body: JSON.stringify({ isAvalabel: false }),
    },
  );
  const res = await prom.json();
  return res;
}
// get tickets by userid
export const getTicketsByUserId = async(id) => {
  const prom = await fetch(
    `${process.env.NEXT_PUBLIC_SURVER_URI}/tickets_by_userId/${id}`,
    {
      headers: {
        ...(await authHeader()),
      },
    },
  );
  const res = await prom.json();
  return res;
}
// get my bookings who has been booked
export const getBookingsTicketsVendor = async(id) => {
  const prom = await fetch(
    `${process.env.NEXT_PUBLIC_SURVER_URI}/mybookings/${id}`,
    {
      headers: {
        ...(await authHeader()),
      },
    },
  );
  const res = await prom.json();
  return res;
}

// get users
export const getUsers = async () => {
  const prom = await fetch(`${process.env.NEXT_PUBLIC_SURVER_URI}/users`, {
    cache: "no-store",
    headers: {
      ...(await authHeader()),
    },
  });
  const res = await prom.json();
  return res;
};
// get user by user role
export const userRole = async(role)=>{
  const prom = await fetch(`${process.env.NEXT_PUBLIC_SURVER_URI}/users_role/${role}`,{
    headers:{
      ...(await authHeader())
    }
  });
  const res = await prom.json();
  return res;
}
// delete users
export const deleteUsers = async (id) => {
  const prom = await fetch(
    `${process.env.NEXT_PUBLIC_SURVER_URI}/users/${id}`,
    {
      method: "DELETE",
      headers: {
        ...(await authHeader()),
      },
    },
  );
  const res = await prom.json();
  if (!res) {
    toast.error("Somthings went to wrong!");
  } else {
    toast.success("Delete succesfully done..!");
  }
  return res;
};
// update users as approve
export const approveUsers = async (id, status) => {
  const prom = await fetch(
    `${process.env.NEXT_PUBLIC_SURVER_URI}/users/${id}`,
    {
      method: "PATCH",
      headers: {
        "content-type": "application/json",
        ...(await authHeader()),
      },
      body: JSON.stringify({ status }),
    },
  );
  const res = await prom.json();
  return res;
};

// advTrue tickets
export const advTrueTickets = async (id) => {
  const prom = await fetch(
    `${process.env.NEXT_PUBLIC_SURVER_URI}/tickets_advTrue/${id}`,
    {
      method: "PATCH",
      headers: {
        "content-type": "application/json",
        ...(await authHeader()),
      },
      body: JSON.stringify({ isAdvertised: true }),
    },
  );
  const res = await prom.json();
  return res;
};
// get advetisment tickets
export const getAdvTickets = async() =>{
  const prom = await fetch(`${process.env.NEXT_PUBLIC_SURVER_URI}/adv_true`,{
    headers:{
      ...(await authHeader())
    }
  });
  const res = await prom.json();
  return res;
}
// advFalse tickets
export const advFalseTickets = async (id) => {
  const prom = await fetch(
    `${process.env.NEXT_PUBLIC_SURVER_URI}/tickets_advFalse/${id}`,
    {
      method: "PATCH",
      headers: {
        "content-type": "application/json",
        ...(await authHeader()),
      },
      body: JSON.stringify({ isAdvertised: false }),
    },
  );
  const res = await prom.json();
  return res;
};

// approved tickets
export const approveTickets = async (id, status) => {
  console.log(status);
  const prom = await fetch(
    `${process.env.NEXT_PUBLIC_SURVER_URI}/tickets/${id}`,
    {
      method: "PATCH",
      headers: {
        "content-type": "application/json",
        ...(await authHeader()),
      },
      body: JSON.stringify({ status }),
    },
  );
  const res = await prom.json();
  return res;
};
// reject tickets
export const rejectTickets = async (id, status) => {
  console.log(status);
  const prom = await fetch(
    `${process.env.NEXT_PUBLIC_SURVER_URI}/tickets_reject/${id}`,
    {
      method: "PATCH",
      headers: {
        "content-type": "application/json",
        ...(await authHeader()),
      },
      body: JSON.stringify({ status }),
    },
  );
  const res = await prom.json();
  return res;
};
// delete tickets
export const deleteTickets = async (id) => {
  const prom = await fetch(
    `${process.env.NEXT_PUBLIC_SURVER_URI}/tickets/${id}`,
    {
      method: "DELETE",
      headers: {
        ...(await authHeader()),
      },
    },
  );
  const res = await prom.json();
  return res;
};

// post booking ticket
export const bookingTicket = async (data) => {
  const prom = await fetch(
    `${process.env.NEXT_PUBLIC_SURVER_URI}/bookticket/`,
    {
      method: "POST",
      headers: {
        'content-type' : 'application/json',
        ...(await authHeader()),
      },
      body:JSON.stringify(data)
    },
  );
  const res = await prom.json();
  return res;
};
// get booking ticket by user id
export const getBookingTicket = async(id) =>{
  const prom = await fetch(`${process.env.NEXT_PUBLIC_SURVER_URI}/bookticket/${id}`,{
    headers:{
      ...(await authHeader())
    }
  });
  const res = await prom.json();
  return res;
}

