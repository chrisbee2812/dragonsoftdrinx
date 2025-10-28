if (!W.EDIT_MODE) W.Modules.use(['Animator.Animator'], function (Animator){
  
  ;[].forEach.call(
    document.querySelectorAll('.Animator'),
    function(node){
      let animator = Animator.create(node)
    })
  
})
