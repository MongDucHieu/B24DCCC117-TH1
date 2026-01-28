import { useEffect, useState } from 'react';
import { Button, Card, Col, Input, List, Row, Space, Typography, message } from 'antd';

const { Title, Paragraph, Text } = Typography;

type Todo = {
	id: number;
	title: string;
	completed: boolean;
};

const STORAGE_KEY = 'bai2_todos';

const Bai2 = () => {
	const [todos, setTodos] = useState<Todo[]>([]);
	const [inputValue, setInputValue] = useState('');
	const [editingId, setEditingId] = useState<number | null>(null);
	const [editingValue, setEditingValue] = useState('');

	useEffect(() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			if (raw) {
				const parsed = JSON.parse(raw);
				if (Array.isArray(parsed)) {
					setTodos(parsed);
				}
			}
		} catch (e) {
			console.error(e);
		}
	}, []);

	useEffect(() => {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
	}, [todos]);

	const handleAdd = () => {
		const value = inputValue.trim();
		if (!value) {
			message.warning('Vui lòng nhập nội dung công việc.');
			return;
		}
		const newTodo: Todo = {
			id: Date.now(),
			title: value,
			completed: false,
		};
		setTodos((prev) => [newTodo, ...prev]);
		setInputValue('');
	};

	const handleDelete = (id: number) => {
		setTodos((prev) => prev.filter((item) => item.id !== id));
		if (editingId === id) {
			setEditingId(null);
			setEditingValue('');
		}
	};

	const toggleCompleted = (id: number) => {
		setTodos((prev) =>
			prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item)),
		);
	};

	const startEdit = (todo: Todo) => {
		setEditingId(todo.id);
		setEditingValue(todo.title);
	};

	const saveEdit = (id: number) => {
		const value = editingValue.trim();
		if (!value) {
			message.warning('Nội dung không được để trống.');
			return;
		}
		setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, title: value } : t)));
		setEditingId(null);
		setEditingValue('');
	};

	const cancelEdit = () => {
		setEditingId(null);
		setEditingValue('');
	};

	return (
		<Row justify='center' style={{ padding: 24 }}>
			<Col xs={24} sm={20} md={16} lg={12} xl={10}>
				<Card>
					<Title level={3}>Bài 2: TodoList</Title>
					<Paragraph>
						<Text>Danh sách công việc được </Text>
						<Text strong>đọc / ghi vào localStorage</Text>. Bạn có thể thêm, sửa, xoá từng
						mục.
					</Paragraph>

					<Space style={{ width: '100%', marginBottom: 16 }}>
						<Input
							placeholder='Nhập công việc cần làm'
							value={inputValue}
							onChange={(e) => setInputValue(e.target.value)}
							onPressEnter={handleAdd}
						/>
						<Button type='primary' onClick={handleAdd}>
							Thêm
						</Button>
					</Space>

					<List
						dataSource={todos}
						locale={{ emptyText: 'Chưa có công việc nào.' }}
						renderItem={(item) => (
							<List.Item
								actions={[
									editingId === item.id ? (
										<Space key='edit-actions'>
											<Button type='link' onClick={() => saveEdit(item.id)}>
												Lưu
											</Button>
											<Button type='link' onClick={cancelEdit}>
												Huỷ
											</Button>
										</Space>
									) : (
										<Button key='edit' type='link' onClick={() => startEdit(item)}>
											Sửa
										</Button>
									),
									<Button
										key='delete'
										type='link'
										danger
										onClick={() => handleDelete(item.id)}
									>
										Xoá
									</Button>,
								]}
							>
								<Space>
									<Button
										size='small'
										type={item.completed ? 'primary' : 'default'}
										onClick={() => toggleCompleted(item.id)}
									>
										{item.completed ? 'Đã xong' : 'Đang làm'}
									</Button>
									{editingId === item.id ? (
										<Input
											value={editingValue}
											onChange={(e) => setEditingValue(e.target.value)}
											onPressEnter={() => saveEdit(item.id)}
											style={{ minWidth: 200 }}
										/>
									) : (
										<Text delete={item.completed}>{item.title}</Text>
									)}
								</Space>
							</List.Item>
						)}
					/>
				</Card>
			</Col>
		</Row>
	);
};

export default Bai2;
