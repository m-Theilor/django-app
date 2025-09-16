document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.dataset.page;
    const API_URL = '/api/equipment/';
    const listUrl = document.body.dataset.listUrl;

    function getCsrfToken() {
        const el = document.querySelector('[name=csrfmiddlewaretoken]');
        return el ? el.value : '';
    }

    function applyStatus(el, message, level='info') {
        if (!el) return;
        const keepMb0 = el.classList.contains('mb-0');
        el.textContent = message;
        el.className = `status alert alert-${level} py-1 px-2` + (keepMb0 ? ' mb-0' : '');
    }

    function showStatus(el) {
        if (!el) return;
        el.classList.remove('d-none');
    }

    if (page === 'list') {
        const tableBody = document.getElementById('equipment-tbody');
        const statusEl = document.getElementById('list-status');
        const emptyHint = document.getElementById('empty-hint');

        const handleDelete = async (event) => {
            event.preventDefault();
            if (!confirm('Confirmar exclusão deste equipamento?')) return;
            const form = event.target;
            const row = form.closest('tr');
            const url = form.action.replace('/equipment/', '/api/equipment/').replace('/delete/', '/');
            try {
                const response = await fetch(url, {
                    method: 'DELETE',
                    headers: { 'X-CSRFToken': getCsrfToken() },
                });
                if (!response.ok) throw new Error('Falha ao excluir.');
                row.remove();
                if (tableBody.rows.length === 0) {
                    emptyHint.style.display = 'block';
                }
                showStatus(statusEl);
                applyStatus(statusEl, 'Equipamento excluído.', 'success');
            } catch (error) {
                showStatus(statusEl);
                applyStatus(statusEl, error.message, 'danger');
            }
        };

        const fetchEquipments = async () => {
            showStatus(statusEl);
            applyStatus(statusEl, 'Carregando...', 'info');
            try {
                const response = await fetch(API_URL);
                if (!response.ok) throw new Error('Falha ao carregar dados.');
                const equipments = await response.json();
                tableBody.innerHTML = '';
                if (equipments.length === 0) {
                    emptyHint.style.display = 'block';
                } else {
                    emptyHint.style.display = 'none';
                    equipments.forEach(eq => {
                        const row = document.createElement('tr');
                        row.innerHTML = `
                            <td>${eq.tipo}</td>
                            <td>${eq.fabricante}</td>
                            <td>${eq.modelo}</td>
                            <td>${eq.numero_serie}</td>
                            <td>${eq.data_compra}</td>
                            <td>${eq.valor_compra}</td>
                            <td class="col-actions">
                                <div class="action-buttons">
                                    <a class="btn btn-sm btn-outline-primary" href="/equipment/${eq.id}/">Ver</a>
                                    <a class="btn btn-sm btn-outline-secondary" href="/equipment/${eq.id}/edit/">Editar</a>
                                    <form class="delete-form" action="/equipment/${eq.id}/delete/" method="post">
                                        <input type="hidden" name="csrfmiddlewaretoken" value="${getCsrfToken()}">
                                        <button type="submit" class="btn btn-sm btn-outline-danger">Excluir</button>
                                    </form>
                                </div>
                            </td>
                        `;
                        row.querySelector('.delete-form').addEventListener('submit', handleDelete);
                        tableBody.appendChild(row);
                    });
                }
                applyStatus(statusEl, 'Lista atualizada.', 'success');
            } catch (error) {
                applyStatus(statusEl, error.message, 'danger');
            }
        };

        document.getElementById('btn-refresh').addEventListener('click', fetchEquipments);
        document.querySelectorAll('.delete-form').forEach(form => form.addEventListener('submit', handleDelete));

        fetchEquipments();
    }

    if (page === 'form') {
        const form = document.getElementById('equipment-form');
        const statusEl = document.getElementById('form-status');
        const equipmentId = document.body.dataset.equipmentId;

        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            showStatus(statusEl);
            applyStatus(statusEl, 'Salvando...', 'info');
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());
            const method = equipmentId ? 'PUT' : 'POST';
            const url = equipmentId ? `${API_URL}${equipmentId}/` : API_URL;
            try {
                const response = await fetch(url, {
                    method,
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRFToken': getCsrfToken(),
                    },
                    body: JSON.stringify(data),
                });
                if (!response.ok) {
                    let msg = 'Erro ao salvar.';
                    try {
                        const errors = await response.json();
                        msg = Object.values(errors).flat().join(' ');
                    } catch (_) {}
                    throw new Error(msg);
                }
                applyStatus(statusEl, equipmentId ? 'Equipamento atualizado.' : 'Equipamento criado.', 'success');
                if (listUrl) {
                    setTimeout(() => { window.location.href = listUrl; }, 600);
                }
            } catch (error) {
                applyStatus(statusEl, `Erro: ${error.message}`, 'danger');
            }
        });
    }

    if (page === 'detail') {
        const deleteForm = document.getElementById('detail-delete-form');
        const statusEl = document.getElementById('detail-status');

        deleteForm.addEventListener('submit', async (event) => {
            event.preventDefault();
            if (!confirm('Tem certeza que deseja excluir este equipamento?')) return;
            showStatus(statusEl);
            applyStatus(statusEl, 'Excluindo...', 'info');
            const url = event.target.action
                .replace('/equipment/', '/api/equipment/')
                .replace('/delete/', '/');
            try {
                const response = await fetch(url, {
                    method: 'DELETE',
                    headers: { 'X-CSRFToken': getCsrfToken() },
                });
                if (!response.ok) throw new Error('Falha ao excluir.');
                applyStatus(statusEl, 'Equipamento excluído. Redirecionando...', 'success');
                setTimeout(() => {
                    if (listUrl) {
                        window.location.href = listUrl;
                    } else {
                        window.location.href = '/';
                    }
                }, 600);
            } catch (error) {
                applyStatus(statusEl, error.message, 'danger');
            }
        });
    }
});