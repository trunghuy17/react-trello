import { Modal, Select } from "antd";
import { useState } from "react";

const { Option } = Select;

interface AddCardModalProps {
  open: boolean;
  onCancel: () => void;
  onCreate: (data: any) => void;
}

export default function AddCardModal({
  open,
  onCancel,
  onCreate,
}: AddCardModalProps) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [member, setMember] = useState<string | null>(null);

  const handleOk = () => {
    if (!title.trim() || !desc.trim() || !member) return;
    onCreate({ title, desc, member });
    setTitle("");
    setDesc("");
    setMember(null);
  };

  return (
    <Modal
      title="Add Card"
      open={open}
      onCancel={onCancel}
      onOk={handleOk}
      okText="OK"
      cancelText="Cancel"
      className="add-card-modal"
    >
      <div className="add-card-row">
        <label className="add-card-label">
          <span className="required">*</span> Title:
        </label>
        <input
          className="add-card-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="add-card-row">
        <label className="add-card-label">
          <span className="required">*</span> Description:
        </label>
        <textarea
          className="add-card-textarea"
          rows={3}
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
      </div>

      <div className="add-card-row">
        <label className="add-card-label">
          <span className="required">*</span> Member:
        </label>

        <Select
          placeholder="Please select"
          value={member ?? undefined}
          onChange={(v) => setMember(v)}
          className="add-card-select"
        >
          <Option value="John">John</Option>
          <Option value="Lisa">Lisa</Option>
          <Option value="David">David</Option>
        </Select>
      </div>
    </Modal>
  );
}
