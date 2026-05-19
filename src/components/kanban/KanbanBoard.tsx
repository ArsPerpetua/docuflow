import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { useTranslation } from 'react-i18next';
import { useKanban, KANBAN_COLUMNS } from '@/hooks/useKanban';
import KanbanColumn from './KanbanColumn';
import Toast from '@/components/ui/Toast';
import type { Document } from '@/types/document.types';

interface Props {
  documents: Document[];
}

export default function KanbanBoard({ documents }: Props) {
  const { t } = useTranslation();
  const { handleDragEnd, getColumnDocuments, toast, isSaving } = useKanban(documents);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <div
          role="region"
          aria-label={t('kanban.board')}
          style={{
            display: 'flex',
            gap: '16px',
            padding: '28px 24px',
            overflowX: 'auto',
            minHeight: 'calc(100vh - 56px)',
            alignItems: 'flex-start',
          }}
        >
          {KANBAN_COLUMNS.map((col) => (
            <KanbanColumn
              key={col.id}
              columnId={col.id}
              label={t(`kanban.columns.${col.id}`)}
              documents={getColumnDocuments(col.id)}
            />
          ))}
        </div>
      </DndContext>

      {isSaving && (
        <div
          style={{
            position: 'fixed',
            left: '20px',
            bottom: '20px',
            zIndex: 999,
            padding: '10px 12px',
            borderRadius: '12px',
            background: '#2f2a22',
            color: '#fff',
            fontSize: '13px',
          }}
        >
          Menyimpan perubahan...
        </div>
      )}

      {toast && <Toast message={toast.message} type={toast.type} />}
    </>
  );
}