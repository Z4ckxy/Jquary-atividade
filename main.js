$(document).ready(function(){
    $('form').on('submit', function(e){
        e.preventDefault();
        const tarefa = $('#tarefaNome').val();
        const novaTarefa = $('<li></li>');
        $(`<button class="button-item">${tarefa}</button>')`).appendTo(novaTarefa);
        $(novaTarefa).appendTo('ul')
        $('#tarefaNome').val('')
        
    });
});
$(document).on('click', '.button-item', function(){
    
    const li = $(this).closest('li')

    if($(this).hasClass('check')){
            $(this).toggleClass('check', false);
            li.toggleClass('active', false);
        } else{
            $(this).toggleClass('check', true);
            li.toggleClass('active', true);
        }
    })
