$(document).ready(function() {
    $('#userForm').on('submit', function(e) {
        e.preventDefault();
        
        // Получаем значения всех полей
        var surname = $('#surname').val();
        var name = $('#name').val();
        var patronymic = $('#patronymic').val();
        var email = $('#email').val();
        
        // Выводим значение отчества в консоль
        console.log('Значение поля "Отчество":', patronymic);
        
        // Выводим все значения отдельными строками
        console.log('Фамилия:', surname);
        console.log('Имя:', name);
        console.log('Отчество:', patronymic);
        console.log('Email:', email);
        
        // Подготавливаем данные для отправки
        var formData = {
            surname: surname,
            name: name,
            patronymic: patronymic,
            email: email
        };
        
        // Отправляем AJAX запрос
        $.ajax({
            url: 'https://jsonplaceholder.typicode.com/posts',
            method: 'POST',
            data: JSON.stringify(formData),
            contentType: 'application/json',
            success: function(response) {
                console.log('Успешно отправлено:', response);
                
                // Отображаем результат на странице
                var resultHtml = '<h3>Данные успешно отправлены!</h3>' +
                               '<p><strong>Фамилия:</strong> ' + surname + '</p>' +
                               '<p><strong>Имя:</strong> ' + name + '</p>' +
                               '<p><strong>Отчество:</strong> ' + patronymic + '</p>' +
                               '<p><strong>Email:</strong> ' + email + '</p>';
                
                $('#result').html(resultHtml);
            },
            error: function(xhr, status, error) {
                console.error('Ошибка при отправке:', error);
                $('#result').html('<h3 style="color: red;">Ошибка при отправке данных</h3>');
            }
        });
    });
});