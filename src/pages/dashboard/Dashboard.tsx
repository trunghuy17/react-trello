import CardList from "../../components/CardList";
import { Button, Modal, Tooltip } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useCallback, useState } from "react";
import { dataTodos } from "../../mocks/todos";
import { DragDropContext, Droppable, type DropResult } from "@hello-pangea/dnd";

function Dashboard() {
  const [dashboard, setDashboard] = useState(dataTodos);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [newListTitle, setNewListTile] = useState("");

  const onDragEnd = useCallback(
    (result: DropResult) => {
      const { type } = result;

      if (type === "LIST") return handleListDrag(result);
      if (type === "CARD") return handleCardDrag(result);
    },
    [dashboard]
  );

  function handleListDrag(result: DropResult) {
    const { source, destination, draggableId } = result;

    if (!destination) return;
    const sourceIndex = source.index;
    const destIndex = destination.index;

    const newColumns = [...dashboard.columns];
    newColumns.splice(sourceIndex, 1);
    newColumns.splice(destIndex, 0, draggableId);

    setDashboard({
      ...dashboard,
      columns: newColumns,
    });
  }

  function handleCardDrag(result: DropResult) {
    const { source, destination, draggableId } = result;

    if (!destination) return;

    const sourceListId = source.droppableId;
    const destListId = destination.droppableId;

    const sourceIndex = source.index;
    const destIndex = destination.index;

    if (sourceListId === destListId) {
      //Drag and drop same list
      const list = dashboard.list[sourceListId];

      const newCards = [...list.cards];

      newCards.splice(sourceIndex, 1);
      newCards.splice(destIndex, 0, draggableId);

      setDashboard({
        ...dashboard,
        list: {
          ...dashboard.list,
          [sourceListId]: {
            ...list,
            cards: newCards,
          },
        },
      });
      return;
    }
    //Drag and drop card different list
    const sourceList = dashboard.list[sourceListId];
    const destList = dashboard.list[destListId];

    const newSourceCards = [...sourceList.cards];
    newSourceCards.splice(sourceIndex, 1);

    const newDestCards = [...destList.cards];
    newDestCards.splice(destIndex, 0, draggableId);

    setDashboard({
      ...dashboard,
      list: {
        ...dashboard.list,
        [sourceListId]: {
          ...sourceList,
          cards: newSourceCards,
        },
        [destListId]: {
          ...destList,
          cards: newDestCards,
        },
      },
    });
  }

  const handleAddList = () => {
    if (!newListTitle.trim()) return;
    const newId = `list=${Date.now()}`;
    const newList = {
      id: newId,
      title: newListTitle,
      cards: [],
    };
    const newDashboard = {
      ...dashboard,
      columns: [...dashboard.columns, newId],
      list: {
        ...dashboard.list,
        [newId]: newList,
      },
    };
    setDashboard(newDashboard);
    closeModal();
  };

  const handleAddCart = (listId: string, data: any) => {
    const newCardId = `card-${Date.now()}`;

    const newCard = {
      id: newCardId,
      titile: data.title,
      desc: data.desc,
      member: data.member,
    };

    const updateDashboard = {
      ...dashboard,
      card: {
        ...dashboard.card,
        [newCardId]: newCard,
      },
      list: {
        ...dashboard.list,
        [listId]: {
          ...dashboard.list[listId],
          cards: [...dashboard.list[listId].cards, newCardId],
        },
      },
    };
    setDashboard(updateDashboard);
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => {
    setIsModalOpen(false);
    setNewListTile("");
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="dashboard">
        <Droppable droppableId="all-list" type="LIST" direction="horizontal">
          {(provided) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className="listContainer"
            >
              {dashboard.columns.map((listId: string, listIndex: number) => {
                const listItem = dashboard.list[listId];
                const cards = listItem.cards.map(
                  (cardId: string) => dashboard.card[cardId]
                );
                return (
                  <CardList
                    key={listItem.id}
                    index={listIndex}
                    listItem={listItem}
                    cards={cards}
                    onAddCard={handleAddCart}
                  />
                );
              })}
              {provided.placeholder}

              <Tooltip>
                <Button
                  icon={<PlusOutlined />}
                  size="large"
                  onClick={openModal}
                >
                  Add another list
                </Button>
              </Tooltip>
            </div>
          )}
        </Droppable>
      </div>
      <Modal
        open={isModalOpen}
        onCancel={closeModal}
        footer={null}
        title="Create new list"
      >
        <div className="add-list-modal_field">
          <label className="add-list-modal_title">Title:</label>
          <input
            type="text"
            value={newListTitle}
            onChange={(e) => setNewListTile(e.target.value)}
            className="add-list-modal_input"
          />
        </div>

        <div className="add-list-modal_btn">
          <Button type="text" danger onClick={closeModal}>
            Close
          </Button>
          <Button type="primary" onClick={handleAddList}>
            Create
          </Button>
        </div>
      </Modal>
    </DragDropContext>
  );
}

export default Dashboard;
