# Phụ lục F · Xác suất cho thí nghiệm nhiễu

[Mục lục](../README.md) · [Văn bản Raw](https://raw.githubusercontent.com/stoanhoc-07/fuzzy-transform-volterra/main/appendices/probability.md) · [Nguồn](../references.md)

Một phép lấy trung bình có làm giảm nhiễu không? Câu trả lời phụ thuộc việc các ô có chịu cùng một sai lệch hay không.

## Từ nhiễu từng ô đến một hệ số (T10)

Kỳ vọng $EX$ là trung bình theo phân phối, bằng $\int x p(x)\,\mathrm dx$ nếu có mật độ $p$. Phương sai $\operatorname{Var}X=E[(X-EX)^2]=EX^2-(EX)^2$ đo độ phân tán. Độ lệch chuẩn là căn của phương sai. Các biến độc lập khi xác suất của mọi giao các biến cố trên từng biến bằng tích các xác suất tương ứng. Khi đó $E(X_iX_j)=EX_i\,EX_j$ cho hai biến khả tích độc lập khác chỉ số.

Trên ô $J_j$ cho nhiễu hằng $\xi_j$, trung bình 0, phương sai $\sigma^2$. Tại nút $i$, đặt $w_j=\int_{J_j}A_i/m_i$. Nhiễu hệ số là $Z=\sum_jw_j\xi_j$, với $\sum w_j=1$. Nếu các ô độc lập, khai triển bình phương cho

$
EZ=0,\qquad EZ^2=\sum_jw_j^2 E\xi_j^2+
2\sum_{j<k}w_jw_k E(\xi_j\xi_k)=\sigma^2\sum_jw_j^2.
$

Nếu các ô cùng mang một nhiễu, $Z=\xi_1$ và không có giảm phương sai. Hai hệ số F có thể tương quan do dùng chung ô dù nhiễu trên các ô độc lập.

Với phân phối đều trên $[-A,A]$, $A>0$, đối xứng cho kỳ vọng 0. Tích phân $x^2/(2A)$ trên đoạn đó cho $\sigma^2=A^2/3$. Do đó

$
\operatorname{RMS}(Z)=\sqrt{EZ^2}=\frac{A}{\sqrt3}\sqrt{\sum_jw_j^2}.
$

Hãy phân biệt **biên độ** $A$ và **độ lệch chuẩn** $\sigma$. Với $m$ ô có trọng số bằng nhau, RMS bằng $A/\sqrt{3m}$. Nếu $A=0{,}3$ và $m=12$, kết quả là $0{,}05$. Cauchy–Schwarz cho $1\le m\sum w_j^2$, nên các trọng số đều cho giá trị nhỏ nhất khi số ô cố định.

## Đọc H4.1 và H10.4

Với $d>0$, trên biến cố $|X-EX|\ge d$ ta có $(X-EX)^2\ge d^2$. Lấy kỳ vọng cho bất đẳng thức Chebyshev

$
\Pr(|X-EX|\ge d)\le\operatorname{Var}(X)/d^2.
$

Trong mỗi lần chạy, lấy $Y$ là trung bình bình phương sai lệch trên các nút trong. Khi nhiễu bị chặn, $Y$ có phương sai hữu hạn. Với $m$ lần chạy độc lập cùng phân phối, phương sai trung bình $\bar Y$ là $\operatorname{Var}(Y)/m$. Chebyshev cho $\bar Y\to EY$ theo xác suất, và $|\sqrt x-\sqrt y|\le\sqrt{|x-y|}$ cho hội tụ của RMS thực nghiệm.

H4.1 giúp so một lần đo với một đường làm trơn. H10.4 gộp 30 lần chạy. Con số 30 là lựa chọn thí nghiệm. Để kiểm tra độ nhạy, thay dãy seed và giữ nguyên số ô quan sát, biên độ, lưới và cách gộp. Khi tăng số nút F trên cùng số ô quan sát, mỗi nón bao ít ô hơn. Thử dự đoán chiều biến đổi của RMS từ $\sum w_j^2$.
