import { Calendar } from '../../../../../types/calendar';
export interface Props {
    list: Calendar.List<Calendar.Item>;
    onClick?: (item: Calendar.Item) => void;
    onLongClick?: (item: Calendar.Item) => void;
}
declare function AtCalendarList({ list, onClick, onLongClick }: Props): JSX.Element | null;
export default AtCalendarList;
