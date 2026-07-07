import { useEffect, useState } from "react";
import { Grid } from "@mui/material";
import { toast } from "react-hot-toast";

import MemberCard from "./MemberCard";
import MemberDialog from "./MemberDialog";
import TeamHeader from "./TeamHeader";
import EmptyMembers from "./EmptyMembers";

import {
  getMembers,
  createMember,
  updateMember,
  deleteMember,
} from "../../api/memberApi";

function MemberList() {
  const [members, setMembers] = useState([]);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);

  useEffect(() => {
    loadMembers();
  }, []);

  const loadMembers = async () => {
    try {

      const data = await getMembers();

      setMembers(data.members || []);

    } catch (err) {

      console.log(err);

      toast.error("Failed to load members");

    }
  };

  const handleCreate = async (member) => {
    try {

      await createMember(member);

      toast.success("Member Added Successfully");

      setOpen(false);

      loadMembers();

    } catch (err) {

      toast.error(
        err.response?.data?.message ||
        "Failed to add member"
      );

    }
  };

  const handleUpdate = async (member) => {
    try {

      await updateMember(
        selectedMember._id,
        member
      );

      toast.success("Member Updated Successfully");

      setSelectedMember(null);

      setOpen(false);

      loadMembers();

    } catch (err) {

      toast.error(
        err.response?.data?.message ||
        "Failed to update member"
      );

    }
  };

  const handleDelete = async (id) => {

    const ok = window.confirm(
      "Delete this member?"
    );

    if (!ok) return;

    try {

      await deleteMember(id);

      toast.success("Member Deleted Successfully");

      loadMembers();

    } catch (err) {

      toast.error(
        err.response?.data?.message ||
        "Delete Failed"
      );

    }
  };

  const filteredMembers = members.filter((member) =>
    member.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <>

      <TeamHeader
        search={search}
        setSearch={setSearch}
        totalMembers={members.length}
        onCreate={() => {
          setSelectedMember(null);
          setOpen(true);
        }}
      />

      <Grid container spacing={3}>

        {filteredMembers.length > 0 ? (

          filteredMembers.map((member) => (

            <Grid
              key={member._id}
              size={{
                xs: 12,
                md: 4,
              }}
            >

              <MemberCard
                member={member}
                onEdit={() => {
                  setSelectedMember(member);
                  setOpen(true);
                }}
                onDelete={() =>
                  handleDelete(member._id)
                }
              />

            </Grid>

          ))

        ) : (

          <EmptyMembers />

        )}

      </Grid>

      <MemberDialog
        open={open}
        onClose={() => {
          setOpen(false);
          setSelectedMember(null);
        }}
        member={selectedMember}
        onSave={
          selectedMember
            ? handleUpdate
            : handleCreate
        }
      />

    </>
  );
}

export default MemberList;