using UnityEditor;

namespace Duinrahaic.TagEditor.Editor
{
    public class TagEditorWindow : EditorWindow
    {
        [MenuItem("Tools/Duinrahaic/Tag Editor")]
        static void Open() => GetWindow<TagEditorWindow>("Tag Editor");
    }
}
