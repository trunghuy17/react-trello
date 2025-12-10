import { DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Card, Tooltip } from "antd";
import CardItem from "./CardItem";
import type { ICardItem, ListItem } from "../types";
import { Draggable, Droppable } from "@hello-pangea/dnd";
import { useState } from "react";
import AddCardModal from "./modals/AddCardModal";

interface CardListProps {
  index: number;
  listItem: ListItem;
  cards: ICardItem[];
  onAddCard: (listId: string, data: any) => void;
}

function CardList({ index, listItem, cards, onAddCard }: CardListProps) {
  const [openAddCard, setOpenAddCard] = useState(false);

  const openModal = () => setOpenAddCard(true);
  const closeModal = () => setOpenAddCard(false);

  const handleCreateCard = (data: any) => {
    onAddCard(String(listItem.id), data);
    closeModal();
  };

  return (
    <>
      <Draggable draggableId={String(listItem.id)} index={index}>
        {(provided) => (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            className="card_list_wrapper"
            style={{
              ...provided.draggableProps.style,
            }}
          >
            <Droppable droppableId={String(listItem.id)} type="CARD">
              {(provided) => (
                <Card
                  className="card_list"
                  size="small"
                  title={listItem.title}
                  extra={
                    <>
                      <Tooltip>
                        <Button
                          shape="circle"
                          size="small"
                          icon={<PlusOutlined />}
                          style={{ marginRight: 4 }}
                          onClick={openModal}
                        />
                      </Tooltip>
                      <Tooltip>
                        <Button
                          danger
                          shape="circle"
                          size="small"
                          icon={<DeleteOutlined />}
                        />
                      </Tooltip>
                    </>
                  }
                >
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className="card_list_container"
                  >
                    {cards.map((card, cardIndex) => (
                      <CardItem key={card.id} index={cardIndex} card={card} />
                    ))}

                    {provided.placeholder}
                  </div>
                </Card>
              )}
            </Droppable>
          </div>
        )}
      </Draggable>

      <AddCardModal
        open={openAddCard}
        onCancel={closeModal}
        onCreate={handleCreateCard}
      />
    </>
  );
}
export default CardList;
